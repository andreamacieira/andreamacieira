'use strict';
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 700px)');
function syncMenu() {
  menu.hidden = !mobile.matches;
  menu.setAttribute('aria-expanded', 'false');
  navigation.hidden = mobile.matches;
}
syncMenu();
mobile.addEventListener('change', syncMenu);
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.hidden = !open;
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a') && mobile.matches) syncMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !navigation.hidden) {
    syncMenu();
    menu.focus();
  }
});
const dialog = document.querySelector('.lightbox');
const expandedImage = dialog.querySelector('img');
const caption = dialog.querySelector('figcaption');
const counter = dialog.querySelector('.image-count');
const previous = dialog.querySelector('.previous-image');
const next = dialog.querySelector('.next-image');
let activeImages = [];
let activeIndex = 0;
let opener;
function showImage(index) {
  activeIndex = (index + activeImages.length) % activeImages.length;
  const image = activeImages[activeIndex];
  expandedImage.src = image.src;
  expandedImage.alt = image.alt;
  caption.textContent = image.caption;
  counter.textContent = `${activeIndex + 1} / ${activeImages.length}`;
  previous.hidden = next.hidden = activeImages.length < 2;
}
function openGallery(images, index, button, title) {
  activeImages = images;
  opener = button;
  dialog.querySelector('h2').textContent = title;
  showImage(index);
  dialog.showModal();
  document.body.classList.add('modal-open');
}
previous.addEventListener('click', () => showImage(activeIndex - 1));
next.addEventListener('click', () => showImage(activeIndex + 1));
dialog.querySelector('.close-lightbox').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) {
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
}});
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  expandedImage.removeAttribute('src');
  opener?.focus();
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showImage(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
for (const gallery of document.querySelectorAll('[data-project]')) {
  const images = (window.portfolioProjects?.[gallery.dataset.project] || []).filter(image =>
    typeof image.src === 'string' && image.src.startsWith(`assets/projects/${gallery.dataset.project}/`) &&
    !image.src.includes('..') && typeof image.alt === 'string' && image.alt.trim() && typeof image.caption === 'string'
  );
  if (!images.length) continue;
  gallery.replaceChildren();
  images.forEach((image, index) => {
    const figure = document.createElement('figure');
    figure.className = 'gallery-item';
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Ampliar: ${image.alt}`);
    const thumbnail = document.createElement('img');
    thumbnail.src = image.src;
    thumbnail.alt = image.alt;
    thumbnail.loading = 'lazy';
    thumbnail.decoding = 'async';
    if (image.width && image.height) { thumbnail.width = image.width; thumbnail.height = image.height; }
    const label = document.createElement('figcaption');
    label.textContent = image.caption;
    button.append(thumbnail);
    figure.append(button, label);
    gallery.append(figure);
    button.addEventListener('click', () => openGallery(images, index, button, gallery.closest('article').querySelector('.eyebrow').textContent));
  });
}
