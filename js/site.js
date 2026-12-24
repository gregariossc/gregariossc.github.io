document.querySelectorAll('#mainNav .nav-link[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    const navigation = document.getElementById('mainNav');
    if (navigation.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(navigation).hide();
    }
  });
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
