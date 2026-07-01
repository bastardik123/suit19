const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const menu = document.querySelector('[data-menu]');
const reveals = document.querySelectorAll('.reveal');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.querySelector('[data-lightbox]');
const lightboxText = document.querySelector('[data-lightbox-text]');
const closeLightbox = document.querySelector('[data-close]');

const setHeader = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
};

setHeader();
window.addEventListener('scroll', setHeader, { passive: true });

menu?.addEventListener('click', () => {
  nav.classList.toggle('is-open');
});

nav?.addEventListener('click', (event) => {
  if (event.target.closest('a')) nav.classList.remove('is-open');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

reveals.forEach((item) => observer.observe(item));

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    lightboxText.textContent = `${item.dataset.caption}. Здесь размещается реальная фотография из публичной галереи 2ГИС или VK магазина.`;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

const close = () => {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
};

closeLightbox?.addEventListener('click', close);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) close();
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') close();
});
