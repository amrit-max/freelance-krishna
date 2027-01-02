const one = (selector) => document.querySelector(selector);
const all = (selector) => document.querySelectorAll(selector);
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const products = new Map([
  ['outdoor', 'Outdoor AC Stand'],
  ['trolley', 'Washing Machine Trolley'],
  ['floor', 'Floor AC Stand'],
]);
const irrigationProducts = new Map([
  ['sprinkler-c-clamp', 'Sprinkler C Clamp / EPC'],
  ['sprinkler-latch-clip', 'Sprinkler Latch Clamp / Clip'],
  ['sprinkler-foot-button', 'Sprinkler Foot Button'],
]);
const hardwareProducts = new Map([
  ['washers', 'Washers'],
  ['fasteners', 'Anchor Fasteners'],
  ['bolts', 'Bolts'],
  ['laser-cut-trim', 'Laser-Cut Decorative Metal Trim Strip'],
]);
const params = new URLSearchParams(location.search);

function enquiryProduct(slug, variant) {
  const product = products.get(slug) || irrigationProducts.get(slug) || hardwareProducts.get(slug);
  if (!product) return '';
  const name = tr(product);
  if (slug === 'outdoor' && ['19', '24', '36'].includes(variant))
    return name + ' (' + tr('Size') + ' ' + variant + ')';
  if (slug === 'trolley' && ['Black', 'White', 'Grey'].includes(variant))
    return name + ' (' + tr(variant) + ')';
  if (irrigationProducts.has(slug) && ['50', '63', '75', '90', '110'].includes(variant))
    return name + ' (' + variant + ' ' + tr('mm') + ')';
  return name;
}

function whatsappLink(text) {
  return 'https://wa.me/' + business.whatsapp + '?text=' + encodeURIComponent(text);
}
let chatProduct;
function updateChat(product, variant) {
  chatProduct = { product, variant };
  const link = one('.whatsapp');
  const subject = enquiryProduct(product, variant) ||
    tr(product || 'AC stands, washing machine trolleys and irrigation fittings');
  link.href = whatsappLink(
    hindi
      ? 'नमस्ते, मुझे ' + subject + ' की जानकारी चाहिए।'
      : 'Hello, I would like to know more about ' + subject + '.'
  );
  const label = tr('Enquire on WhatsApp');
  link.title = label;
  link.setAttribute('aria-label', label);
}
function initMascot() {
  const art = one('.hero-art'),
    fan = one('.fan-button');
  let timer;
  const ready = () => !preference.matches && !art.matches('.paused,.offscreen');
  function stop() {
    art.classList.remove('spinning', 'tracking', 'wink');
    fan.hidden = !ready();
  }
  stop();
  preference.addEventListener('change', stop);
  // Read the paused state after main.js has handled the same click.
  one('.motion-control').addEventListener('click', () => requestAnimationFrame(stop));
  fan.addEventListener('click', () => {
    if (!ready()) return;
    clearTimeout(timer);
    art.classList.add('spinning');
    timer = setTimeout(() => art.classList.remove('spinning'), 2200);
  });
  const cta = one('.hero-copy .primary');
  cta.addEventListener('pointerenter', () => {
    if (ready()) art.classList.add('wink');
  });
  cta.addEventListener('pointerleave', () => art.classList.remove('wink'));
  const hero = one('.hero');
  hero.addEventListener('pointermove', (e) => {
    if (!ready() || e.pointerType !== 'mouse') return;
    const bounds = one('.mascot').getBoundingClientRect();
    const dx = e.clientX - bounds.x - bounds.width * 0.65;
    const dy = e.clientY - bounds.y - bounds.height * 0.21;
    const distance = Math.max(75, Math.hypot(dx, dy));
    art.classList.add('tracking');
    one('.gaze').style.transform =
      'translate(' + (dx * 14) / distance + 'px,' + (dy * 12) / distance + 'px)';
  });
  hero.addEventListener('pointerleave', () => art.classList.remove('tracking'));
}
function initDetails() {
  const parts = [
    ['bottom', 27, 21, 'castor', 'Castor wheel', 'Four wheels let you roll the trolley into place.'],
    [
      'bottom',
      82,
      65,
      'adjuster',
      'Adjustment knob',
      'Each rail has a knob for setting the size of the frame.',
    ],
    [
      'bottom',
      21,
      89,
      'foot',
      'Levelling foot',
      'A threaded foot at each corner lets you adjust the height.',
    ],
    ['top', 74, 18, 'pad', 'Textured corner pad', 'The washing machine rests on four grooved pads.'],
    [
      'top',
      21,
      82,
      'trolley-wheel',
      'Corner support',
      'See how the pad, frame and castor meet at each corner.',
    ],
    [
      'stand',
      41,
      73,
      'ac-brackets',
      'Mounting holes',
      'A row of holes runs along each angle rail.',
      38,
      74,
    ],
    [
      'stand',
      75,
      89,
      'ac-brackets',
      'Bolted joint',
      'Three bolts connect each tapered support to its rail.',
      75,
      89,
    ],
    [
      'stand',
      57,
      37,
      'ac-brackets',
      'Tapered arm',
      'The metal arm narrows towards its outer end.',
      57,
      37,
    ],
  ];
  const views = {
    bottom: ['trolley', 'Trolley underside'],
    top: ['trolley-top', 'Trolley top'],
    stand: ['ac-brackets', 'Outdoor AC Stand'],
  };
  const host = one('.whole'),
    full = one('.whole img'),
    zoom = one('.macro img');
  const pins = parts.map(([view, x, y], i) => {
    const pin = document.createElement('button');
    pin.className = 'pin';
    pin.type = 'button';
    pin.textContent = i < 5 ? i + 1 : i - 4;
    pin.style.left = x + '%';
    pin.style.top = y + '%';
    pin.onclick = () => show(i);
    host.append(pin);
    return pin;
  });
  let current = 0;
  function show(i, refreshChat = true) {
    current = i;
    const [view, , , src, name, copy, x, y] = parts[i];
    const ac = view === 'stand';
    const slug = ac ? 'outdoor' : 'trolley';
    full.src = 'assets/white/' + views[view][0] + '.webp';
    full.alt = tr(views[view][1]);
    host.classList.toggle('stand', ac);
    one('.flip').hidden = ac;
    one('.flip span').textContent = tr(view === 'bottom' ? 'Show top' : 'Show underside');
    pins.forEach((pin, n) => {
      pin.hidden = parts[n][0] !== view;
      pin.setAttribute('aria-pressed', i === n);
      pin.setAttribute('aria-label', pin.textContent + '. ' + tr(parts[n][4]));
    });
    all('[data-view]').forEach((b) =>
      b.setAttribute('aria-pressed', (b.dataset.view === 'stand') === ac)
    );
    zoom.src = 'assets/white/' + (src.includes('-') ? '' : 'detail-') + src + '.webp';
    zoom.alt = tr(name);
    zoom.style.transform = ac ? 'scale(2.7)' : 'none';
    zoom.style.objectPosition = ac ? x + '% ' + y + '%' : '50% 46%';
    zoom.style.transformOrigin = ac ? x + '% ' + y + '%' : 'center';
    one('.part-number').textContent = ac ? '0' + (i - 4) + ' / 03' : '0' + (i + 1) + ' / 05';
    one('.detail-info h3').textContent = tr(name);
    one('.part-copy').textContent = tr(copy);
    one('.detail a').href = 'contact.html?product=' + slug + '#enquiry';
    if (!preference.matches) zoom.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 250 });
    if (refreshChat) updateChat(slug);
  }
  all('[data-view]').forEach((b) => (b.onclick = () => show(b.dataset.view === 'stand' ? 5 : 0)));
  one('.flip').onclick = () => show(current < 3 ? 3 : 0);
  all('.part-controls button').forEach(
    (b, n) =>
      (b.onclick = () => {
        const ac = current >= 5,
          start = ac ? 5 : 0,
          count = ac ? 3 : 5;
        show(start + ((current - start + count + (n ? 1 : -1)) % count));
      })
  );
  show(0);
  document.addEventListener('languagechange', () => show(current, false));
}
function initFinder() {
  const finder = one('#finder'),
    mount = one('#mounting'),
    cta = one('.fit a');
  const inputs = Array.from(all('.measure input'));
  const replay = one('.replay'),
    diagram = one('.diagram-toggle');
  const assembly = one('.assembly'),
    drawing = one('.drawing');
  const choices = all('[data-appliance]');
  let washer = false,
    manual = false,
    pending = false;
  function draw(progress) {
    const clamp = (x) => Math.max(0, Math.min(1, x));
    const arms = 1 - clamp(progress * 2.2);
    const drop = 1 - clamp((progress - 0.34) * 1.72);
    assembly.style.setProperty('--spread', arms * 210 + 'px');
    assembly.style.setProperty('--drop', drop * 200 + 'px');
    assembly.style.setProperty('--alpha', 1 - arms * 0.7);
    assembly.style.setProperty('--guide', drop);
    const tighten = clamp((progress - 0.42) / 0.31);
    assembly.style.setProperty('--turn', (1 - tighten) * 360 + 'deg');
    assembly.style.setProperty('--inset', (1 - tighten) * 102 + 'px');
    assembly.style.setProperty('--lift', (1 - tighten) * 30 + 'px');
    assembly.style.setProperty('--bolts', clamp((progress - 0.35) * 12) * clamp((0.9 - progress) * 9));
    assembly.style.setProperty('--bolt', Math.sin(Math.PI * tighten));
  }
  function scrollFrame() {
    pending = false;
    if (manual || assembly.hasAttribute('hidden')) return;
    const rect = assembly.getBoundingClientRect();
    if (rect.bottom < 0) return;
    draw(
      preference.matches ? 1 : (innerHeight - rect.top) / Math.min(innerHeight * 0.8, rect.height * 0.96)
    );
  }
  function schedule() {
    if (!pending && !manual && !assembly.hasAttribute('hidden')) {
      pending = true;
      requestAnimationFrame(scrollFrame);
    }
  }
  function guide(active) {
    assembly.toggleAttribute('hidden', active);
    drawing.toggleAttribute('hidden', !active);
    replay.hidden = active || preference.matches;
    diagram.setAttribute('aria-pressed', active);
    diagram.textContent = tr(active ? 'Show AC assembly' : 'Measurement guide');
    if (!active) draw(1);
  }
  diagram.onclick = () => guide(drawing.hasAttribute('hidden'));
  replay.onclick = () => {
    const start = performance.now();
    manual = true;
    replay.disabled = true;
    function tick(now) {
      const t = (now - start) / 2000;
      if (t < 1 && !preference.matches && !assembly.hasAttribute('hidden')) {
        draw(t);
        requestAnimationFrame(tick);
      } else {
        draw(1);
        replay.disabled = false;
        manual = false;
      }
    }
    requestAnimationFrame(tick);
  };
  function update(refreshChat = true) {
    const slug = washer ? 'trolley' : mount.value;
    const query = new URLSearchParams({ product: slug });
    const name = products.get(slug);
    one('.match strong').textContent = tr(name);
    inputs.forEach((input, i) => {
      const key = i ? 'depth' : 'width';
      const valid = input.value && input.validity.valid;
      one('#' + key + '-label').textContent = valid ? input.value + ' cm' : tr(i ? 'Depth' : 'Width');
      if (valid) query.set(key, input.value);
    });
    cta.href = 'contact.html?' + query + '#enquiry';
    if (refreshChat) updateChat(slug);
  }
  choices.forEach(
    (b) =>
      (b.onclick = () => {
        washer = b.dataset.appliance === 'washer';
        choices.forEach((choice) => choice.setAttribute('aria-pressed', choice === b));
        mount.hidden = one('[for="mounting"]').hidden = washer;
        guide(washer || mount.value !== 'outdoor');
        update();
      })
  );
  mount.onchange = () => {
    guide(mount.value !== 'outdoor');
    update();
  };
  inputs.forEach((input) => {
    input.onfocus = () => guide(true);
    input.oninput = update;
  });
  cta.onclick = (e) => {
    if (!inputs.every((el) => el.reportValidity())) e.preventDefault();
  };
  function sync() {
    guide(!drawing.hasAttribute('hidden'));
    update(false);
    schedule();
  }
  sync();
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  preference.addEventListener('change', sync);
  document.addEventListener('languagechange', sync);
  finder.addEventListener('focusin', update);
}

if (one('.hero-art')) {
  initMascot();
  initDetails();
  initFinder();
}
const initialProduct = params.get('product');
updateChat(enquiryProduct(initialProduct) ? initialProduct : null, params.get('variant'));
document.addEventListener('languagechange', () => updateChat(chatProduct.product, chatProduct.variant));
