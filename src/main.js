import './styles.css';
import { initIntro } from './intro.js';

initIntro();

const icons = {
  'arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  'arrow-left': '<path d="M19 12H5m6-6-6 6 6 6"/>',
  'arrow-up': '<path d="M12 19V5m-6 6 6-6 6 6"/>',
  phone: '<path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a15 15 0 0 1-7-7l3-2-2-5Z"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  play: '<path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" stroke="none"/>',
  download: '<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14"/>',
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}
function fillIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((element) => {
    element.innerHTML = icon(element.dataset.icon);
  });
}
fillIcons();

const slides = [
  { image: 'living-room', label: 'Living space' },
  { image: 'kitchen-design', label: 'Kitchen' },
  { image: 'bedroom-design', label: 'Bedroom' },
];
let slideIndex = 0;
const slideBars = document.querySelector('#slide-bars');
slides.forEach((slide, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'slide-bar';
  button.setAttribute('aria-label', `Show ${slide.label}`);
  button.addEventListener('click', () => showSlide(index));
  slideBars.append(button);
});
function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  const slide = slides[slideIndex];
  document.querySelector('#hero-image').src = `/images/${slide.image}.webp`;
  document.querySelector('#slide-number').textContent = String(slideIndex + 1).padStart(2, '0');
  document.querySelector('#slide-caption').textContent = slide.label;
  [...slideBars.children].forEach((button, i) => {
    button.classList.toggle('selected', i === slideIndex);
    button.setAttribute('aria-pressed', String(i === slideIndex));
  });
}
showSlide(0);
document.querySelector('#previous-slide').addEventListener('click', () => showSlide(slideIndex - 1));
document.querySelector('#next-slide').addEventListener('click', () => showSlide(slideIndex + 1));

const services = [
  {
    title: 'Living spaces', type: 'Living space', image: 'interior-detail',
    description: 'Comfortable layouts for the heart of your home.',
    detail: 'Explore furniture layouts, lighting, finishes and storage for a welcoming living area that fits your daily routine.',
  },
  {
    title: 'Kitchen interiors', type: 'Kitchen', image: 'kitchen-design',
    description: 'Practical kitchen ideas with a clean, modern feel.',
    detail: 'Discuss your kitchen layout, cabinet storage, work surfaces and material preferences to find a direction for your space.',
  },
  {
    title: 'Bedroom design', type: 'Bedroom', image: 'bedroom-design',
    description: 'Calm, personal spaces to unwind in.',
    detail: 'Consider wardrobes, bedside storage, lighting and finishes to create a bedroom that feels comfortable and personal.',
  },
];
const serviceGrid = document.querySelector('#service-grid');
services.forEach((service, index) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'service-card';
  card.innerHTML = `<img src="/images/${service.image}.webp" alt="" />
    <div class="service-body"><div class="service-title"><h3>${service.title}</h3><span class="card-arrow">${icon('arrow-right')}</span></div>
    <p>${service.description}</p></div>`;
  card.addEventListener('click', () => showService(index));
  serviceGrid.append(card);
});

const gallery = [
  { title: 'Sunlit living room', category: 'Living spaces', image: 'living-room' },
  { title: 'Classic kitchen', category: 'Kitchens', image: 'kitchen-design' },
  { title: 'Restful bedroom', category: 'Bedrooms', image: 'bedroom-design' },
  { title: 'Warm, open living', category: 'Living spaces', image: 'warm-living' },
  { title: 'Contemporary lounge', category: 'Living spaces', image: 'interior-detail' },
  { title: 'Wood and stone accents', category: 'Living spaces', image: 'wood-detail' },
];
const categories = ['All', 'Living spaces', 'Kitchens', 'Bedrooms'];
let selectedCategory = 'All';
const filters = document.querySelector('#gallery-filters');
const galleryGrid = document.querySelector('#gallery-grid');
function renderGallery() {
  [...filters.children].forEach((button) => {
    const selected = button.textContent === selectedCategory;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  galleryGrid.replaceChildren();
  gallery.forEach((item, index) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'gallery-card';
    card.innerHTML = `<img src="/images/${item.image}.webp" alt="" loading="lazy" /><span>${item.title}</span>`;
    card.addEventListener('click', () => showGallery(index));
    galleryGrid.append(card);
  });
}
categories.forEach((category) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'filter';
  button.textContent = category;
  button.addEventListener('click', () => {
    selectedCategory = category;
    renderGallery();
  });
  filters.append(button);
});
renderGallery();

const dialog = document.querySelector('#detail-dialog');
const dialogContent = document.querySelector('#dialog-content');
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});
function showService(index) {
  const service = services[index];
  dialogContent.innerHTML = `<img class="dialog-image" src="/images/${service.image}.webp" alt="" />
    <div class="dialog-body"><h3>${service.title}</h3><p>${service.detail}</p>
    <button class="button button-primary" id="enquire-service" type="button">Enquire about this <span>${icon('arrow-right')}</span></button></div>`;
  document.querySelector('#enquire-service').addEventListener('click', () => {
    document.querySelector('#project-type').value = service.type;
    dialog.close();
    location.hash = 'contact';
  });
  dialog.setAttribute('aria-label', service.title);
  dialog.showModal();
}
function showGallery(index) {
  const item = gallery[index];
  dialogContent.innerHTML = `<img class="dialog-image" src="/images/${item.image}.webp" alt="${item.title}" />
    <div class="dialog-body"><h3>${item.title}</h3><p>Interior inspiration · ${item.category}</p>
    <button class="button button-primary" type="button" id="inspired-enquiry">Discuss this style ${icon('arrow-right')}</button></div>`;
  document.querySelector('#inspired-enquiry').addEventListener('click', () => {
    const types = { 'Living spaces': 'Living space', Kitchens: 'Kitchen', Bedrooms: 'Bedroom' };
    document.querySelector('#project-type').value = types[item.category];
    document.querySelector('#project-message').value = `I’m interested in the “${item.title}” style.`;
    dialog.close();
    location.hash = 'contact';
  });
  dialog.setAttribute('aria-label', item.title);
  dialog.showModal();
}

document.querySelector('#enquiry-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = `Hello WoodAura Interios, I’m ${form.get('name')}. I’d like to enquire about a ${form.get('type')} project.\n\n${form.get('message')}`;
  window.open(`https://wa.me/918521532333?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
function closeMenu() {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  menuToggle.innerHTML = icon('menu');
}
menuToggle.addEventListener('click', () => {
  if (nav.classList.contains('open')) {
    closeMenu();
  } else {
    nav.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation');
    menuToggle.innerHTML = icon('close');
  }
});
const navLinks = [...nav.querySelectorAll('a')];
navLinks.forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 720) closeMenu();
});
function updateNavigation() {
  const marker = window.scrollY + Math.min(window.innerHeight * .35, 220);
  let current = 'home';
  for (const id of ['home', 'services', 'inspiration', 'about', 'contact']) {
    if (document.getElementById(id).offsetTop <= marker) current = id;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'contact';
  navLinks.forEach((link) => {
    const active = link.hash === `#${current}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();

const filmVideo = document.getElementById('studio-film-video');
const filmOverlay = document.getElementById('film-play-overlay');
const heroFilmTrigger = document.getElementById('hero-film-trigger');

function startStudioFilm() {
  if (!filmVideo) return;
  filmVideo.controls = true;
  if (filmOverlay) filmOverlay.classList.add('is-hidden');
  filmVideo.play().catch(() => {});
}

if (filmOverlay && filmVideo) {
  filmOverlay.addEventListener('click', startStudioFilm);
  filmVideo.addEventListener('play', () => {
    filmVideo.controls = true;
    filmOverlay.classList.add('is-hidden');
  });
}

if (heroFilmTrigger) {
  heroFilmTrigger.addEventListener('click', (event) => {
    event.preventDefault();
    const section = document.getElementById('film');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'center' });
    startStudioFilm();
  });
}
