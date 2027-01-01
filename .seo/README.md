# Search setup and launch checklist

The website has two public pages. Home (/) contains the product photos, expandable buying questions, stand finder and company information. Contact Us (/contact) contains the address, map, supplier profile and enquiry form.

Edit the body of each HTML file directly. Keep the IDs and headings of product cards in sync with the enquiry links. The Hindi button translates the current page in place using js/language.js. English is the initial HTML language. Hindi has no separate URL or independent search listing.

Run `node .seo/build.cjs` after updating the content or domain. This refreshes both HTML heads, business and product list markup, sitemap.xml and robots.txt. The generated files work directly on Netlify without a build command or npm dependencies.

## Before launch

- Calls and WhatsApp use the same sales number in `js/settings.js`. After changing it, run `node .seo/build.cjs` to refresh the static links and structured data. The IndiaMART listing has a supplier contact route and is linked from the contact page. Confirm the physical map pin, regular business hours and delivery terms with the owner before adding them to the business markup.
- Check the details for AC stand sizes 19, 24 and 36. Units, certified weight limits, prices, delivery areas and genuine reviews would all help buyers. Publish only details the manufacturer confirms. The implementation deliberately omits unverified ratings, offers and prices. [Product snippet requirements](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)
- The [IndiaMART company profile](https://www.indiamart.com/aastha-irrigation-solutions/aboutus.html) supports the Jaipur location and manufacturing, wholesale and retail activities. The full street address comes from the supplied business label.

## When the custom domain is ready

1. Check availability and ownership of `aasthairrigationsolutions.com` before using it. Connect the chosen hostname, configure HTTPS and verify the certificate and page paths. Pick a single preferred hostname.
2. Change `origin` in `.seo/build.cjs` to the final HTTPS origin without a trailing slash. Run `node .seo/build.cjs`. Check both languages, image links, the sitemap and robots.txt before publishing. This setting only changes website files.
3. At cutover, permanently redirect each old URL to its equivalent on the new domain. Preserve paths and query strings. Test the old Netlify hostname, www and non-www for a single final destination. Verify the final URL of each page matches its canonical, including trailing slash behaviour. [Google’s domain migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
4. Verify ownership in [Google Search Console](https://search.google.com/search-console/), submit `/sitemap.xml`, inspect Home and Contact Us, and use Change of Address when moving an indexed property. Validate the published business and breadcrumb markup in [Rich Results Test](https://search.google.com/test/rich-results).
5. Update the website link on IndiaMART and the verified Google Business Profile, if eligible. Use the real business name, primary category, address, hours, phone, accurate photos and genuine customer reviews. [Google Business Profile guidance](https://support.google.com/business/answer/7091?hl=en)

## How to measure results

Record the publication date. In Search Console, compare the first complete 28 days with the next 28 days. Separate brand queries from product searches and review clicks, impressions, click-through rate and landing pages for each language. Check indexing and real visitor Core Web Vitals once data exists. Track qualified calls and enquiries separately from button clicks. Lighthouse checks are local diagnostics and cannot predict Google rankings.
