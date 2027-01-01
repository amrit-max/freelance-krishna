const toggle = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
const mobile = window.matchMedia('(max-width: 680px)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.hidden = false;
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
mobile.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!toggle.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const control = document.querySelector('.motion-control');
if (control) {
  const art = control.closest('.hero-art');
  function syncMotion() {
    art.classList.toggle('animated', motion.matches);
    control.hidden = !motion.matches;
  }
  syncMotion();
  motion.addEventListener('change', syncMotion);
  control.addEventListener('click', () => {
    const paused = art.classList.toggle('paused');
    control.setAttribute(
      'aria-label',
      tr(paused ? 'Resume mascot animation' : 'Pause mascot animation')
    );
  });
  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(([entry]) => {
      art.classList.toggle('offscreen', !entry.isIntersecting);
    });
    visibility.observe(art);
  }
}

// Add a single entrance when a section appears. Content stays visible without JS.
if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('arriving');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08 }
  );
  document
    .querySelectorAll('.products h2, .cards article, .about-inner > *, .location')
    .forEach((item) => observer.observe(item));
}

const gallery = one('.gallery');
const categories = one('.categories');
if (categories) {
  const cards = one('.cards');
  const controls = one('.product-controls');
  const [previous, playback, next] = controls.querySelectorAll('button');
  const position = controls.querySelector('span');
  const section = cards.closest('.products');
  let count;
  let timer;
  let inView = false;
  let paused = false;
  let touching = false;

  function syncProducts() {
    count = cards.querySelectorAll('article:not([hidden])').length;
    controls.hidden = count < 2;
    updatePosition();
    scheduleSlide();
  }

  function cardStep() {
    // The first and last products both snap to the center.
    return (cards.scrollWidth - cards.clientWidth) / (count - 1);
  }

  function updatePosition() {
    if (!mobile.matches || controls.hidden) return;
    const index = Math.max(0, Math.min(count - 1, Math.round(cards.scrollLeft / cardStep())));
    const label = (index + 1) + ' / ' + count;
    if (position.textContent === label) return;
    position.textContent = label;
    previous.disabled = index === 0;
    next.disabled = index === count - 1;
  }

  function moveProduct(direction) {
    cards.scrollBy({ left: direction * cardStep(), behavior: motion.matches ? 'smooth' : 'instant' });
    scheduleSlide();
  }

  function wrapToStart() {
    // Slide the last card out beside the first without scrolling back through the entire range.
    const items = cards.querySelectorAll('article:not([hidden])');
    const step = cardStep();
    cards.style.scrollSnapType = 'none';
    cards.scrollLeft = 0;
    const timing = { duration: 340, easing: 'ease-out' };
    function slide(item, end) {
      return item.animate(
        { transform: [`translateX(${end + step}px)`, `translateX(${end}px)`] },
        timing
      );
    }
    slide(items[0], 0);
    if (items.length > 2) slide(items[1], 0);
    const outgoing = slide(items[items.length - 1], -step * items.length);
    outgoing.onfinish = outgoing.oncancel = () => cards.style.removeProperty('scroll-snap-type');
  }

  function scheduleSlide() {
    clearTimeout(timer);
    if (!mobile.matches || !motion.matches || !inView || paused || touching || controls.hidden ||
        document.hidden || section.querySelector(':focus-visible')) return;
    timer = setTimeout(() => {
      if (gallery.open) return;
      if (next.disabled) {
        wrapToStart();
        scheduleSlide();
      } else {
        moveProduct(1);
      }
    }, 2000);
  }

  function syncPlayback() {
    playback.hidden = !motion.matches;
    playback.classList.toggle('paused', paused);
    playback.setAttribute('aria-label', tr(paused ? 'Resume product slideshow' : 'Pause product slideshow'));
    position.setAttribute('aria-live', paused || !motion.matches ? 'polite' : 'off');
    scheduleSlide();
  }

  playback.onclick = () => {
    paused = !paused;
    syncPlayback();
  };
  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.5;
      scheduleSlide();
    }, { threshold: 0.5 });
    visibility.observe(cards);
  }
  section.addEventListener('touchstart', () => {
    touching = true;
    clearTimeout(timer);
  }, { passive: true });
  function releaseTouch(event) {
    touching = event.touches.length > 0;
    scheduleSlide();
  }
  section.addEventListener('touchend', releaseTouch);
  section.addEventListener('touchcancel', releaseTouch);
  section.addEventListener('wheel', scheduleSlide, { passive: true });
  section.addEventListener('focusin', scheduleSlide);
  section.addEventListener('focusout', () => queueMicrotask(scheduleSlide));
  gallery.addEventListener('close', scheduleSlide);
  document.addEventListener('visibilitychange', scheduleSlide);
  document.addEventListener('languagechange', syncPlayback);
  motion.addEventListener('change', syncPlayback);
  mobile.addEventListener('change', scheduleSlide);
  syncPlayback();
  previous.onclick = () => moveProduct(-1);
  next.onclick = () => moveProduct(1);
  cards.addEventListener('scroll', updatePosition);
  window.addEventListener('resize', updatePosition);
  syncProducts();
  all('.variants').forEach((group) => {
    const slug = group.dataset.product;
    const link = group.closest('.card-copy').querySelector('.button');
    group.addEventListener('click', (event) => {
      const option = event.target.closest('button');
      if (!option) return;
      const selected = option.getAttribute('aria-pressed') !== 'true';
      group.querySelectorAll('button').forEach((button) => {
        button.setAttribute('aria-pressed', selected && button === option);
      });
      const url = new URL(link.href);
      if (selected) url.searchParams.set('variant', option.value);
      else url.searchParams.delete('variant');
      link.href = url.href;
      updateChat(slug, url.searchParams.get('variant'));
      if (mobile.matches && selected && motion.matches) {
        paused = true;
        syncPlayback();
      }
    });
  });
  // Give readers time to finish the expanded answer on the mobile carousel.
  cards.querySelectorAll('.product-help').forEach((details) => {
    details.addEventListener('toggle', () => {
      if (details.open && mobile.matches && motion.matches) {
        paused = true;
        syncPlayback();
      }
    });
  });
  categories.hidden = false;
  categories.addEventListener('click', (event) => {
    const selected = event.target.closest('[data-filter]');
    if (!selected) return;
    const category = selected.dataset.filter;
    categories.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', button === selected);
    });
    all('.cards article').forEach((card) => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
    cards.querySelectorAll('.product-help[open]').forEach(details => { details.open = false; });
    cards.scrollLeft = 0;
    syncProducts();
    updateChat(
      category === 'irrigation'
        ? 'Irrigation fittings'
        : category === 'appliances'
          ? 'Stands & trolleys'
          : null
    );
  });
}

if (gallery?.showModal) {
  const image = gallery.querySelector('img');
  const counter = gallery.querySelector('p');
  let photos;
  let current;
  const detailLink = gallery.querySelector('.gallery-details');
  detailLink.onclick = () => {
    gallery.close();
    document.querySelector('[data-view="' + detailLink.dataset.product + '"]').click();
  };

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.src = photo.href;
    image.alt = tr(photo.dataset.description || photo.querySelector('img')?.alt || photo.textContent);
    counter.textContent = current + 1 + ' / ' + photos.length;
  }

  document.querySelectorAll('.photo-link, .factory-photo').forEach((link) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const figure = link.closest('figure');
      photos = Array.from(figure.querySelectorAll('a'));
      detailLink.hidden = !link.dataset.explorer;
      detailLink.dataset.product = link.dataset.explorer || '';
      gallery.querySelector('.gallery-controls').hidden = photos.length === 1;
      const factory = figure.classList.contains('factory');
      gallery.classList.toggle('factory-gallery', factory);
      gallery.querySelector('h3').textContent = factory
        ? figure.getAttribute('aria-label')
        : link.closest('article').querySelector('h3').textContent;
      showPhoto(photos.indexOf(link));
      gallery.showModal();
    });
  });
  gallery.querySelector('.previous').addEventListener('click', () => showPhoto(current - 1));
  gallery.querySelector('.next').addEventListener('click', () => showPhoto(current + 1));
  gallery.querySelector('.close-gallery').addEventListener('click', () => gallery.close());
  let start;
  image.addEventListener(
    'touchstart',
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    },
    { passive: true }
  );
  image.addEventListener('touchend', (event) => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5)
      showPhoto(current + (dx < 0 ? 1 : -1));
    start = null;
  });
  gallery.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });
  gallery.addEventListener('click', (event) => {
    if (event.target === gallery) gallery.close();
  });
}

function showAddress() {
  all('.address-link').forEach((link) => {
    link.textContent = tr(business.address);
    link.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(business.address);
    link.title = tr('Open in Google Maps');
  });
}
showAddress();
document.addEventListener('languagechange', showAddress);

const form = document.querySelector('#enquiry');
if (form) {
  const { address, phone: businessPhone, email } = business;
  const locationFields = [
    one('.location a[href^="tel"]'),
    one('.location a[href^="mailto"]'),
  ];
  [businessPhone, email].forEach((value, i) => {
    const field = locationFields[i];
    field.parentElement.hidden = !value;
    field.textContent = value;
    field.href = (i === 0 ? 'tel:' : 'mailto:') + value;
  });
  one('.location address').hidden = !(address || businessPhone || email);
  if (address) {
    const map = one('.map iframe');
    map.src = 'https://www.google.com/maps?q=' + encodeURIComponent(address) + '&output=embed';
    map.hidden = one('.map').hidden = false;
  }

  const submit = form.querySelector('button');
  const statusLine = one('#status');
  const { name: customer, phone, message, access_key: key, kind, city, quantity } = form.elements;
  const slug = params.get('product');
  const irrigation = irrigationProducts.has(slug);
  const product = products.get(slug) || irrigationProducts.get(slug);
  const emailEnabled = key.value && !key.value.startsWith('[');
  const type = params.get('type');
  if (type === 'bulk' || type === 'dealer') kind.value = type;
  let lastPrefill = '';
  function configure() {
    const trade = kind.value !== 'product';
    one('.order-info').hidden = !trade;
    city.disabled = quantity.disabled = !trade;
    const subject = kind.selectedOptions[0].textContent;
    const item = enquiryProduct(slug, params.get('variant'));
    const brand = irrigation || !product ? 'Aastha Irrigation Solutions' : 'Krishna';
    form.elements.subject.value = [brand, item, subject].filter(Boolean).join(' ');
    const dimensions = (irrigation ? [] : ['width', 'depth'])
      .map((k) => {
        const value = Number(params.get(k));
        if (value >= 0.1 && value <= 999)
          return tr(k === 'width' ? 'Width' : 'Depth') + ' ' + value + ' cm';
      })
      .filter(Boolean);
    let template = '';
    if (trade) {
      template = tr(
        kind.value === 'dealer'
          ? 'Please share your dealer terms and product range.'
          : 'Please send me a bulk quote.'
      );
      if (item) template += ' ' + item + '.';
    } else if (item) {
      template = hindi
        ? 'कृपया ' + item + ' की कीमत और उपलब्धता बताएं।'
        : 'Please send me the price and availability of the ' + item + '.';
    }
    if (dimensions.length)
      template += ' ' + dimensions.join(', ') + '. ' + tr('Please confirm the fit.');
    if (message.value === lastPrefill) message.value = template;
    message.defaultValue = template;
    lastPrefill = template;
    if (!emailEnabled) {
      submit.firstChild.nodeValue = tr('Continue to WhatsApp') + ' ';
      one('#delivery-note').hidden = hasWhatsApp;
    }
  }
  configure();
  kind.addEventListener('change', configure);
  document.addEventListener('languagechange', configure);

  form.addEventListener('input', (event) => {
    event.target.setCustomValidity('');
    if (!submit.disabled) statusLine.textContent = '';
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;

    const number = phone.value.trim();
    const digits = number.replace(/\D/g, '');
    customer.setCustomValidity(customer.value.trim() ? '' : tr('Please enter your name.'));
    phone.setCustomValidity(
      /^\+?[\d ().-]+$/.test(number) && digits.length >= 7 && digits.length <= 15
        ? ''
        : tr('Enter a phone number with 7 to 15 digits.')
    );
    message.setCustomValidity(message.value.trim() ? '' : tr('Please enter a message.'));
    if (!form.reportValidity()) return;

    if (!emailEnabled) {
      const lines = [form.elements.subject.value, customer.value.trim(), number];
      if (!city.disabled && city.value.trim())
        lines.push(tr('Delivery city') + ' – ' + city.value.trim());
      if (!quantity.disabled && quantity.value) lines.push(tr('Quantity') + ' – ' + quantity.value);
      lines.push(message.value.trim());
      window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
      statusLine.textContent = tr('Review and send your message in WhatsApp.');
      return;
    }

    submit.disabled = true;
    statusLine.textContent = tr('Sending your enquiry…');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Submission failed');
      const previousKind = kind.value;
      form.reset();
      kind.value = previousKind;
      configure();
      if (motion.matches)
        one('.contact-art img').animate(
          [
            { transform: 'translateY(0)' },
            { transform: 'translateY(-18px) rotate(-5deg)' },
            { transform: 'translateY(0)' },
          ],
          { duration: 520 }
        );
      statusLine.textContent = tr('Thank you. Your enquiry has been sent.');
    } catch {
      statusLine.textContent = tr('We couldn’t confirm delivery. Please try again or use WhatsApp.');
    } finally {
      submit.disabled = false;
    }
  });
}
