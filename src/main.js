import './styles.css';

const PHONE_E164 = '+918521533333';
const WA_NUMBER = '918521533333';

const icons = {
  'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
  'arrow-left': '<path d="M19 12H5m6-6-6 6 6 6"/>',
  'arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  'arrow-up': '<path d="M12 19V5m-6 6 6-6 6 6"/>',
  phone: '<path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a15 15 0 0 1-7-7l3-2-2-5Z"/>',
  'message-circle': '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.7A8.4 8.4 0 1 1 21 11.5Z"/>',
  gem: '<path d="M6 3h12l4 6-10 12L2 9l4-6Z"/><path d="M2 9h20M12 21 8.5 9 12 3l3.5 6L12 21Z"/>',
  'heart-handshake': '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/><path d="M12 5 9 8a2 2 0 0 0 3 3l2-2 3 3"/>',
  sparkles: '<path d="m12 3-1.9 5.8L4 10.7l5.8 1.9L12 18.5l1.9-5.9L20 10.7l-6.1-1.9Z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
  headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  quote: '<path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.2-1.8 4-4 4M20 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.2-1.8 4-4 4"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z" fill="currentColor" stroke="none"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'map-pin': '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  instagram: '<rect width="18" height="18" x="3" y="3" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
}

function fillIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
  });
}
fillIcons();

/* Preloader */
const preloader = document.getElementById('preloader');
function hidePreloader() {
  if (!preloader) return;
  preloader.classList.remove('is-visible');
  preloader.classList.add('is-done');
  preloader.setAttribute('aria-hidden', 'true');
  document.documentElement.classList.remove('preload-active');
}
if (preloader && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  preloader.classList.add('is-visible');
  preloader.addEventListener('click', hidePreloader, { once: true });
  window.setTimeout(hidePreloader, 2300);
} else {
  hidePreloader();
}

/* Sticky Header + Floating Back-to-Top */
const header = document.getElementById('site-header');
const backToTop = document.getElementById('back-to-top');
const desktopLinks = [...document.querySelectorAll('.desktop-nav a')];

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  backToTop.classList.toggle('visible', y > 520);

  // Subtle hero parallax
  const activeSlide = document.querySelector('.hero-slide.active');
  if (activeSlide && y < window.innerHeight * 1.2) {
    activeSlide.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0) scale(1)`;
  }

  // Highlight active desktop nav link
  const marker = y + Math.min(window.innerHeight * 0.35, 220);
  let current = 'home';
  for (const id of ['home', 'services', 'about', 'portfolio', 'enquiry', 'contact']) {
    const sec = document.getElementById(id);
    if (sec && sec.offsetTop <= marker) current = id;
  }
  desktopLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* Mobile Drawer */
const drawer = document.getElementById('mobile-drawer');
const menuBtn = document.getElementById('mobile-menu-btn');
const drawerClose = document.getElementById('drawer-close');

function setDrawer(open) {
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  menuBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn.addEventListener('click', () => setDrawer(true));
drawerClose.addEventListener('click', () => setDrawer(false));
drawer.querySelectorAll('[data-drawer-close]').forEach((el) => {
  el.addEventListener('click', () => setDrawer(false));
});
window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024 && drawer.classList.contains('open')) setDrawer(false);
});

/* Hero Carousel */
const heroSlidesData = [
  { img: '/images/hero-living.webp', label: 'Living Room' },
  { img: '/images/hero-kitchen.webp', label: 'Modular Kitchen' },
  { img: '/images/hero-bedroom.webp', label: 'Master Bedroom' },
];
const heroSlidesEl = document.getElementById('hero-slides');
const heroDashesEl = document.getElementById('hero-dashes');
const heroLabelEl = document.getElementById('hero-slide-label');
const heroCounterEl = document.getElementById('hero-slide-counter');
let heroIdx = 0;
let heroTimer = 0;

heroSlidesData.forEach((s, i) => {
  const img = document.createElement('img');
  img.src = s.img;
  img.alt = s.label;
  img.className = 'hero-slide' + (i === 0 ? ' active' : '');
  if (i === 0) img.setAttribute('fetchpriority', 'high');
  heroSlidesEl.appendChild(img);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'slide-dash' + (i === 0 ? ' active' : '');
  btn.setAttribute('aria-label', `Show ${s.label}`);
  btn.addEventListener('click', () => {
    showHero(i);
    restartHeroTimer();
  });
  heroDashesEl.appendChild(btn);
});

function showHero(i) {
  heroIdx = (i + heroSlidesData.length) % heroSlidesData.length;
  [...heroSlidesEl.children].forEach((img, k) => {
    img.classList.toggle('active', k === heroIdx);
    if (k !== heroIdx) img.style.transform = '';
  });
  [...heroDashesEl.children].forEach((btn, k) => {
    btn.classList.toggle('active', k === heroIdx);
    btn.setAttribute('aria-pressed', String(k === heroIdx));
  });
  heroLabelEl.textContent = heroSlidesData[heroIdx].label;
  heroCounterEl.textContent = `${String(heroIdx + 1).padStart(2, '0')} / ${String(heroSlidesData.length).padStart(2, '0')}`;
}
function restartHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = window.setInterval(() => showHero(heroIdx + 1), 6200);
}
restartHeroTimer();

/* Services */
const services = [
  { roman: 'i.', title: 'Architecture', desc: 'Complete architectural planning, drawings and space optimisation for new homes.', img: '/images/srv-arch.webp' },
  { roman: 'ii.', title: 'Interior Design', desc: 'Beautiful and functional residential interiors tailored to the way you live.', img: '/images/srv-interior.webp' },
  { roman: 'iii.', title: 'Renovation', desc: 'Transforming existing spaces into modern, efficient environments.', img: '/images/srv-renovation.webp' },
  { roman: 'iv.', title: 'Home Decoration', desc: 'Elegant furniture, lighting, decor and finishing solutions.', img: '/images/srv-decor.webp' },
];
const servicesGrid = document.getElementById('services-grid');
services.forEach((s) => {
  const a = document.createElement('a');
  a.href = '#portfolio';
  a.className = 'service-card reveal';
  a.innerHTML = `<div class="service-img-wrap"><img src="${s.img}" alt="${s.title}" loading="lazy" /><span class="service-roman">${s.roman}</span></div>
    <div class="service-body"><h3>${s.title}</h3><p>${s.desc}</p><span class="card-link">Explore More ${icon('arrow-up-right')}</span></div>`;
  servicesGrid.appendChild(a);
});

/* Products */
const products = [
  { title: 'Blinds', desc: 'Roller, zebra and blackout blinds for light control and privacy.', img: '/images/prod-blinds.webp' },
  { title: 'PVC Panels', desc: 'Easy-clean wall and ceiling panels in contemporary finishes.', img: '/images/prod-pvc.webp' },
  { title: 'WPC Panels', desc: 'Fluted wood-look panels with a warm grain and lasting finish.', img: '/images/prod-wpc.webp' },
  { title: 'Glass Films', desc: 'Frosted and decorative films for privacy without losing light.', img: '/images/prod-glassfilm.webp' },
  { title: 'Designer Wallpapers', desc: 'Textured, designer wallpapers that give a wall its character.', img: '/images/prod-wallpaper.webp' },
  { title: 'UV Marble Sheets', desc: 'High-gloss marble-finish sheets for a luxury look at a smart cost.', img: '/images/prod-uvmarble.webp' },
];
const productsGrid = document.getElementById('products-grid');
products.forEach((p) => {
  const waMsg = encodeURIComponent(`Hello WoodAura Interiors, I would like to enquire about ${p.title}. Please share options, samples and pricing.`);
  const card = document.createElement('article');
  card.className = 'product-card reveal';
  card.innerHTML = `<div class="product-img-wrap"><img src="${p.img}" alt="${p.title}" loading="lazy" /></div>
    <div class="product-body"><h3>${p.title}</h3><p>${p.desc}</p>
    <a class="card-link" href="https://wa.me/${WA_NUMBER}?text=${waMsg}" target="_blank" rel="noopener noreferrer">${icon('message-circle')} Enquire on WhatsApp</a></div>`;
  productsGrid.appendChild(card);
});

/* Why Choose Us */
const whyItems = [
  { icon: 'gem', title: 'Quality Materials', desc: 'Thoughtfully selected materials and beautiful finishes that hold up over time.' },
  { icon: 'heart-handshake', title: 'Customer Satisfaction', desc: 'Designs developed around your requirements, not around a template.' },
  { icon: 'sparkles', title: 'Creative Designs', desc: 'Unique interior concepts shaped for the way each space is actually used.' },
  { icon: 'headphones', title: 'Professional Support', desc: 'Clear guidance from the first conversation through to the final handover.' },
];
const whyGrid = document.getElementById('why-grid');
whyItems.forEach((w) => {
  const div = document.createElement('div');
  div.className = 'why-card reveal';
  div.innerHTML = `<div class="why-icon">${icon(w.icon)}</div><h3>${w.title}</h3><p>${w.desc}</p>`;
  whyGrid.appendChild(div);
});

/* Working Process */
const steps = [
  { num: '01', title: 'Consultation & Discovery', desc: 'We understand your needs, preferences and budget, and look closely at the space itself.' },
  { num: '02', title: 'Design & Planning', desc: 'Concepts, moodboards and visual ideas are developed so you can see the direction before work begins.' },
  { num: '03', title: 'Material Selection', desc: 'Colours, materials, finishes and design details are finalised together.' },
  { num: '04', title: 'Project Execution', desc: 'The approved design is brought to life with careful coordination on site.' },
];
const processTrack = document.getElementById('process-track');
steps.forEach((st) => {
  const div = document.createElement('div');
  div.className = 'process-step reveal';
  div.innerHTML = `<div class="process-num">${st.num}</div><div><h3>${st.title}</h3><p>${st.desc}</p></div>`;
  processTrack.appendChild(div);
});

/* Portfolio + Lightbox */
const portfolioItems = [
  { title: 'The Ivory Lounge', cat: 'Living Room', img: '/images/port-ivory.webp', shape: 'wide' },
  { title: 'Serene Master Suite', cat: 'Bedroom', img: '/images/hero-bedroom.webp', shape: 'tall' },
  { title: 'Teak & Marble Kitchen', cat: 'Kitchen', img: '/images/hero-kitchen.webp', shape: 'wide' },
  { title: 'The Quiet Study', cat: 'Office', img: '/images/port-study.webp', shape: 'tall' },
  { title: 'Spa Bath', cat: 'Bathroom', img: '/images/port-spabath.webp', shape: 'wide' },
  { title: 'Golden Hour Living', cat: 'Living Room', img: '/images/hero-living.webp', shape: 'tall' },
  { title: 'Warm Minimal Bedroom', cat: 'Bedroom', img: '/images/port-warmbed.webp', shape: 'wide' },
  { title: 'Marble & Light Kitchen', cat: 'Kitchen', img: '/images/prod-uvmarble.webp', shape: 'tall' },
  { title: 'Boutique Workspace', cat: 'Office', img: '/images/srv-arch.webp', shape: 'wide' },
];
const categories = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Office', 'Bathroom'];
let activeCat = 'All';
const filtersEl = document.getElementById('portfolio-filters');
const portGridEl = document.getElementById('portfolio-grid');

function renderPortfolio() {
  [...filtersEl.children].forEach((b) => {
    const on = b.textContent === activeCat;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  portGridEl.replaceChildren();
  portfolioItems.forEach((item) => {
    if (activeCat !== 'All' && item.cat !== activeCat) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `portfolio-card ${item.shape}`;
    btn.innerHTML = `<div class="portfolio-img-wrap"><img src="${item.img}" alt="${item.title}" loading="lazy" /></div>
      <div class="portfolio-caption"><strong>${item.title}</strong><span>${item.cat}</span></div>`;
    btn.addEventListener('click', () => openLightbox(item));
    portGridEl.appendChild(btn);
  });
}
categories.forEach((cat) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'filter-tab';
  b.textContent = cat;
  b.addEventListener('click', () => {
    activeCat = cat;
    renderPortfolio();
  });
  filtersEl.appendChild(b);
});
renderPortfolio();

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbCat = document.getElementById('lightbox-cat');
const lbTitle = document.getElementById('lightbox-title');
const lbEnquire = document.getElementById('lightbox-enquire');

function openLightbox(item) {
  lbImg.src = item.img;
  lbImg.alt = item.title;
  lbCat.textContent = item.cat;
  lbTitle.textContent = item.title;
  lbEnquire.onclick = () => {
    const spaceEl = document.getElementById('enq-space');
    const msgEl = document.getElementById('enq-message');
    const map = { 'Living Room': 'Living Room', Bedroom: 'Bedroom', Kitchen: 'Kitchen', Office: 'Office', Bathroom: 'Other' };
    if (spaceEl) spaceEl.value = map[item.cat] || '';
    if (msgEl) msgEl.value = `I am interested in a design inspired by "${item.title}" (${item.cat}).`;
    closeLightbox();
  };
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.querySelector('[data-lightbox-close]').addEventListener('click', closeLightbox);

/* Materials Horizontal Carousel */
const materials = [
  { sub: 'Veined, polished surfaces', title: 'Marble', img: '/images/mat-marble.webp' },
  { sub: 'Warm, enduring grain', title: 'Teak Wood', img: '/images/mat-teak.webp' },
  { sub: 'Honest, tactile texture', title: 'Natural Stone', img: '/images/port-spabath.webp' },
  { sub: 'Light without compromise', title: 'Glass', img: '/images/prod-glassfilm.webp' },
  { sub: 'Layered, soft finishes', title: 'Premium Fabrics', img: '/images/hero-bedroom.webp' },
];
const matScroller = document.getElementById('materials-scroller');
materials.forEach((m) => {
  const div = document.createElement('article');
  div.className = 'material-card';
  div.innerHTML = `<img src="${m.img}" alt="${m.title}" loading="lazy" /><div class="material-shade"></div>
    <div class="material-info"><span>${m.sub}</span><h3>${m.title}</h3></div>`;
  matScroller.appendChild(div);
});
document.getElementById('mat-prev').addEventListener('click', () => matScroller.scrollBy({ left: -322, behavior: 'smooth' }));
document.getElementById('mat-next').addEventListener('click', () => matScroller.scrollBy({ left: 322, behavior: 'smooth' }));

/* Testimonials */
const testimonials = [
  { text: '“Sample placeholder. Replace this text with a genuine customer review once you have one to share.”', author: 'Customer name', role: 'Sample placeholder' },
  { text: '“Sample placeholder. This space is ready for a real testimonial about a completed WoodAura project.”', author: 'Customer name', role: 'Sample placeholder' },
  { text: '“Sample placeholder. Add the words of a real client here, along with their name and the project type.”', author: 'Customer name', role: 'Sample placeholder' },
];
const testText = document.getElementById('testimonial-text');
const testAuthor = document.getElementById('testimonial-author');
const testRole = document.getElementById('testimonial-role');
const testBars = document.getElementById('test-bars');
let testIdx = 0;

testimonials.forEach((_, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'test-bar' + (i === 0 ? ' active' : '');
  b.setAttribute('aria-label', `Show testimonial ${i + 1}`);
  b.addEventListener('click', () => showTestimonial(i));
  testBars.appendChild(b);
});
function showTestimonial(i) {
  testIdx = (i + testimonials.length) % testimonials.length;
  const item = testimonials[testIdx];
  testText.textContent = item.text;
  testAuthor.textContent = item.author;
  testRole.textContent = item.role;
  [...testBars.children].forEach((b, k) => b.classList.toggle('active', k === testIdx));
}
showTestimonial(0);
document.getElementById('test-prev').addEventListener('click', () => showTestimonial(testIdx - 1));
document.getElementById('test-next').addEventListener('click', () => showTestimonial(testIdx + 1));

/* FAQ Accordion */
const faqs = [
  {
    q: 'What types of interior design services do you offer?',
    a: 'We handle architecture and space planning, complete residential interiors, renovation of existing homes, and home decoration including furniture, lighting and finishes. We also supply blinds, PVC and WPC panels, glass films, wallpapers and UV marble sheets.',
  },
  {
    q: 'Do you provide customized interior designs?',
    a: 'Yes. Every project is designed from scratch around your space, your routine and your budget. Nothing is taken from a fixed template.',
  },
  {
    q: 'Can I discuss my budget before starting?',
    a: 'Absolutely. The first consultation is free and completely open. Tell us your budget and we will suggest what is realistic, what can be phased, and where it is worth spending.',
  },
  {
    q: 'Do you design modular kitchens?',
    a: 'Yes. Modular kitchens are one of our core services, from layout and storage planning to shutters, countertops and lighting.',
  },
  {
    q: 'How can I book a consultation?',
    a: `Call or WhatsApp us at +91 85215 33333, or send the enquiry form on this page. We will confirm a convenient time, at your home or at our studio in Punpun.`,
  },
  {
    q: 'Where is WoodAura Interiors located?',
    a: 'We are based in Punpun, Patna, Bihar, and work with clients across Patna and nearby districts.',
  },
];
const faqList = document.getElementById('faq-list');
faqs.forEach((f, i) => {
  const item = document.createElement('div');
  item.className = 'faq-item' + (i === 0 ? ' open' : '');
  item.innerHTML = `<button type="button" class="faq-trigger" aria-expanded="${i === 0}"><span>${f.q}</span><span class="faq-plus">${icon('plus')}</span></button>
    <div class="faq-panel"><div><p>${f.a}</p></div></div>`;
  const trigger = item.querySelector('.faq-trigger');
  trigger.addEventListener('click', () => {
    const willOpen = !item.classList.contains('open');
    [...faqList.children].forEach((other) => {
      other.classList.remove('open');
      other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      item.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
  faqList.appendChild(item);
});

/* Enquiry Form -> WhatsApp */
document.getElementById('enquiry-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const lines = [
    `Hello WoodAura Interiors, I would like to book a free consultation.`,
    ``,
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
  ];
  if (data.get('space')) lines.push(`Space Type: ${data.get('space')}`);
  if (data.get('budget')) lines.push(`Estimated Budget: ${data.get('budget')}`);
  if (data.get('message')) lines.push(`Message: ${data.get('message')}`);
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
});

/* Global Escape handler */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (lightbox.classList.contains('open')) closeLightbox();
    if (drawer.classList.contains('open')) setDrawer(false);
    hidePreloader();
  }
});

/* Scroll Reveals */
const revealEls = [...document.querySelectorAll('.reveal')];
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}

// Keep unused phone constant ready for reference checks
void PHONE_E164;
