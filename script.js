
// MOBILE NAVIGATION
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  });
}

// AUTOMATIC FOOTER YEAR
document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// IMAGE VIEWER
const images = Array.from(document.querySelectorAll('img'))
  .filter(img => img.getAttribute('src') && !img.closest('.image-viewer'));

let currentImage = 0;

const viewer = document.createElement('div');
viewer.className = 'image-viewer';
viewer.setAttribute('role', 'dialog');
viewer.setAttribute('aria-modal', 'true');
viewer.setAttribute('aria-label', 'Image viewer');
viewer.innerHTML = `
  <button class="viewer-close" aria-label="Close image viewer">×</button>
  <button class="viewer-prev" aria-label="Previous image">‹</button>
  <div class="viewer-content">
    <img class="viewer-image" src="" alt="">
    <p class="viewer-caption"></p>
    <span class="viewer-counter"></span>
  </div>
  <button class="viewer-next" aria-label="Next image">›</button>
`;

document.body.appendChild(viewer);

const viewerImage = viewer.querySelector('.viewer-image');
const viewerCaption = viewer.querySelector('.viewer-caption');
const viewerCounter = viewer.querySelector('.viewer-counter');
const closeButton = viewer.querySelector('.viewer-close');
const previousButton = viewer.querySelector('.viewer-prev');
const nextButton = viewer.querySelector('.viewer-next');

function showImage(index) {
  if (!images.length) return;

  currentImage = (index + images.length) % images.length;

  const selected = images[currentImage];

  viewerImage.src = selected.currentSrc || selected.src;
  viewerImage.alt = selected.alt || 'Portfolio photograph';
  viewerCaption.textContent = selected.alt || '';
  viewerCounter.textContent =
    `${currentImage + 1} / ${images.length}`;
}

function openViewer(index) {
  showImage(index);
  viewer.classList.add('active');
  document.body.classList.add('viewer-open');
  closeButton.focus();
}

function closeViewer() {
  viewer.classList.remove('active');
  document.body.classList.remove('viewer-open');
}

images.forEach((img, index) => {
  img.classList.add('clickable-image');
  img.setAttribute('tabindex', '0');
  img.setAttribute('role', 'button');
  img.setAttribute('aria-label', 'Open image: ' + (img.alt || 'Portfolio image'));

  img.addEventListener('click', () => openViewer(index));

  img.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openViewer(index);
    }
  });
});

closeButton.addEventListener('click', closeViewer);

previousButton.addEventListener('click', () => {
  showImage(currentImage - 1);
});

nextButton.addEventListener('click', () => {
  showImage(currentImage + 1);
});

viewer.addEventListener('click', event => {
  if (event.target === viewer) closeViewer();
});

document.addEventListener('keydown', event => {
  if (!viewer.classList.contains('active')) return;

  if (event.key === 'Escape') closeViewer();
  if (event.key === 'ArrowLeft') showImage(currentImage - 1);
  if (event.key === 'ArrowRight') showImage(currentImage + 1);
});
