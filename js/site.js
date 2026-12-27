const menuToggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('mainNav');

const setMenu = (open) => {
  menu.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
};

menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

const ticker = document.querySelector('.ticker');

// The banner doesn't move with reduced motion, so there is nothing to pause.
ticker.disabled = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

ticker.addEventListener('click', () => {
  ticker.setAttribute('aria-pressed', String(ticker.getAttribute('aria-pressed') !== 'true'));
});

const gallery = document.getElementById('clubGallery');

if (gallery) {
  const photos = Array.from(gallery.children);

  for (let index = photos.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [photos[index], photos[swapIndex]] = [photos[swapIndex], photos[index]];
  }

  gallery.replaceChildren(...photos);
}
