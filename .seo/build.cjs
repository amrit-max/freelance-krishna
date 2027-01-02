// Run node .seo/build.cjs to refresh the two page heads and search files.
// The HTML bodies are the source of truth. Netlify serves the result directly.
const fs = require('node:fs');
const path = require('node:path');
const business = require('../js/settings.js');
const root = path.resolve(__dirname, '..');
const origin = 'https://gleeful-blancmange-831ff8.netlify.app';
const name = 'Aastha Irrigation Solutions';
const profile = 'https://www.indiamart.com/aastha-irrigation-solutions/';
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const write = (file, text) => {
  const dest = path.join(root, file);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  if (!fs.existsSync(dest) || read(file) !== text) fs.writeFileSync(dest, text);
};
const postal = {
  '@type':'PostalAddress',
  streetAddress:'Plot No. 59, Shiva Nagar-2, Road No. 14, Harmada, Sikar Road',
  addressLocality:'Jaipur', addressRegion:'Rajasthan', postalCode:'302013', addressCountry:'IN'
};
if (!business.address.startsWith(postal.streetAddress) || !business.address.includes(postal.postalCode))
  throw Error('Check the postal address in .seo/build.cjs and js/settings.js');


const pages = [
  {
    file: 'index.html', path: '/',
    title: 'Aastha Irrigation Solutions | AC Stands & Fittings in Jaipur',
    description: 'Aastha Irrigation Solutions makes Krishna AC stands, washing machine trolleys, sprinkler clamps, fittings and metal hardware in Jaipur. Request a bulk quote.',
    image: 'white/krishna-bracket-set',
    alt: 'Two white metal AC brackets with the Krishna Iron Angle Bracket Set box'
  },
  {
    file: 'contact.html', path: '/contact',
    title: 'Contact Aastha Irrigation Solutions | Harmada, Jaipur',
    description: 'Find Aastha Irrigation Solutions on Sikar Road, Harmada, Jaipur 302013. Ask about product sizes, dealer terms, bulk pricing and customised packaging.',
    image: 'ac-mascot-krishna',
    alt: 'Krishna outdoor AC mascot on two white tapered wall brackets'
  }
];

const img = file => origin + '/assets/' + file + '.webp';
const id = key => ({'@id': origin + '/#' + key});
const publisher = {
  '@type': 'LocalBusiness', ...id('business'), name, url: origin + '/',
  address: postal, sameAs: [
    profile,
    'https://youtube.com/@aasthairrigationsolutions',
    'https://www.instagram.com/aasthairrigationsolutions/'
  ],
  brand: {'@type':'Brand', name:'Krishna'},
  image: [img('white/krishna-bracket-set'),img('trolley-studio'),img('white/sprinkler-foot-button')],
  logo: origin + '/assets/krishna-logo.webp',
  telephone: business.phone, email: business.email,
  description: pages[0].description.split('. ')[0],
  contactPoint: {'@type':'ContactPoint', contactType:'Sales', telephone:'+' + business.whatsapp, email:business.email, url:origin + '/contact#enquiry'}
};
const site = {'@type':'WebSite', ...id('website'), name, url:origin + '/', inLanguage:['en','hi'], publisher:id('business')};

function head(page, body) {
  const home = page.path === '/';
  const {title, description} = page;
  const canonical = origin + page.path;
  const image = img(page.image);
  const webPage = {
    '@type': home ? 'WebPage' : 'ContactPage',
    '@id': canonical + '#page', url:canonical, name:title, description,
    inLanguage:'en', isPartOf:id('website'), about:id('business'),
    primaryImageOfPage:{'@type':'ImageObject', contentUrl:image, caption:page.alt}
  };
  const graph = [publisher,site,webPage];
  if (home) {
    // Use the visible product names, order and anchors. No invented ratings or prices.
    const cards = [...body.matchAll(/<article id="([^"]+)"[^>]*>[^]*?<h3>([^<]+)<\/h3>/g)];
    if (!cards.length || cards.length !== body.split('<article ').length - 1)
      throw Error('Each product needs an article ID and heading');
    webPage.mainEntity = id('products');
    graph.push({
      '@type':'ItemList', ...id('products'), name:'Our Products',
      itemListElement: cards.map(([,key,label],i) => ({
        '@type':'ListItem', position:i+1, name:label, url:canonical+'#'+key
      }))
    });
  } else {
    webPage.mainEntity = id('business');
    webPage.breadcrumb = {'@id':canonical+'#breadcrumbs'};
    graph.push({
      '@type':'BreadcrumbList', ...webPage.breadcrumb,
      itemListElement:[
        {'@type':'ListItem',position:1,name:'Home',item:origin+'/'},
        {'@type':'ListItem',position:2,name:'Contact Us',item:canonical}
      ]
    });
  }
  const preloads = [];
  if (home) {
    preloads.push('<link rel="preload" as="image" href="assets/rooftop.webp" media="(max-width: 680px)" fetchpriority="high">');
    const mascot = body.match(/<image id="ac-unit" href="([^"]+)"/)[1];
    preloads.push(`<link rel="preload" as="image" href="${mascot}" fetchpriority="high">`);
  }
  preloads.push('<link rel="preload" href="assets/anton.woff2" as="font" type="font/woff2" crossorigin>');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="robots" content="max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${name}">
  <meta property="og:locale" content="en_IN">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:alt" content="${escape(page.alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">
  <link rel="icon" type="image/png" sizes="96x96" href="assets/favicon-96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="assets/apple-touch-icon.png">
  ${preloads.join('\n  ')}
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/experience.css">
  <script src="js/settings.js" defer></script>
  <script src="js/language.js" defer></script>
  <script src="js/experience.js" defer></script>
  <script src="js/main.js" defer></script>
  <script type="application/ld+json">
${JSON.stringify({'@context':'https://schema.org','@graph':graph}, null, 2).replace(/^/gm,'  ')}
  </script>
</head>
`;
}

const sitemap = [];
for (const page of pages) {
  const source = read(page.file);
  const start = source.indexOf('<body>');
  if (start === -1) throw Error('Missing body in '+page.file);
  // Keep these links usable before scripts load and in search results.
  const body = source.slice(start)
    .replace(/<a class="whatsapp" href="https:\/\/wa\.me\/\d*"/g, '<a class="whatsapp" href="https://wa.me/' + business.whatsapp + '"')
    .replace(/(<a class="call-link"( data-whatsapp)? href="tel:)[^"]*("[^>]*>[^]*?<span>)[^<]*/g,
      (_, start, whatsapp, icon) => whatsapp
        ? start + '+' + business.whatsapp + icon + business.whatsappLabel
        : start + business.phone + icon + business.phoneLabel)
    .replace(/href="mailto:[^"]*"/g, 'href="mailto:' + business.email + '"')
    .replace(/(<a class="email-link"[^]*?<span>)[^<]*/g, '$1' + escape(business.email));
  const images = new Set([...body.matchAll(/(?:src|href)="assets\/([^"]+\.webp)"/g)].map(m=>m[1]));
  for (const filename of images) {
    if (!fs.existsSync(path.join(root,'assets',filename))) throw Error('Missing image '+filename);
  }
  // Exclude decorative artwork and avoid listing query variants as separate pages.
  const imageTags = [...images].filter(f => !['krishna-logo.webp','krishna-wordmark.webp'].includes(f) && !f.startsWith('ac-mascot') && !f.startsWith('ac-assembly'))
    .map(f=>'    <image:image><image:loc>'+origin+'/assets/'+f+'</image:loc></image:image>');
  sitemap.push(['  <url>','    <loc>'+origin+page.path+'</loc>',...imageTags,'  </url>'].join('\n'));
  write(page.file, head(page, body) + body);
}
write('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: '+origin+'/sitemap.xml\n');
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemap.join('\n')}
</urlset>
`);
console.log('Built '+sitemap.length+' static pages for '+origin);
