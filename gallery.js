// 1. Spot Switcher (Tabs) + Photo Cycling (< > & Dots) within the Active Spot
const spotGalleryData = {
  choryang: {
    title: 'Choryang Ibagu-gil',
    tagline: 'A storytelling walk with history',
    photos: [
      { src: 'choryang6.jpg', alt: 'Choryang Ibagu-gil Overlook' },
      { src: 'choryang5.jpg', alt: 'Choryang Ibagu-gil Overlook' },
      { src: 'choryang7.jpg', alt: 'Choryang Ibagu-gil Overlook' },
      { src: 'choryang8.jpg', alt: 'Choryang Ibagu-gil Overlook' },
      { src: 'choryang 15.jpg', alt: 'Choryang Ibagu-gil Overlook' },
      { src: 'choryang10.jpg', alt: 'Choryang Ibagu-gil Overlook' }
    ]
  },
  f1963: {
    title: 'F1963',
    tagline: 'Where industrial heritage meets art',
    photos: [
      { src: 'f1963-2.jpg', alt: 'f1963 Cultural Space' },
      { src: 'f1963-3.jpg', alt: 'f1963 Cultural Space' },
      { src: 'f1963-4.jpg', alt: 'f1963 Cultural Space' },
      { src: 'f1963-8.jpg', alt: 'f1963 Cultural Space' },
      { src: 'f1963-9.jpg', alt: 'f1963 Cultural Space' },
      { src: 'f1963-10.jpg', alt: 'f1963 Cultural Space' },
      { src: 'f1963-11.jpg', alt: 'f1963 Cultural Space' },
      { src: 'f1963-12.jpg', alt: 'f1963 Cultural Space' },
      { src: 'f1963-5.jpg', alt: 'f1963 Cultural Space' }
    ]
  },
  morundae: {
    title: 'Morundae',
    tagline: 'A quiet coastal escape in Busan',
    photos: [
      { src: 'murundae2.jpg', alt: 'Morundae Coastal Cliffs' },
      { src: 'morundae8.jpg', alt: 'Morundae Ocean Horizon' },
      { src: 'murundae3.jpg', alt: 'Morundae Ocean Horizon' },
      { src: 'murundae5.jpg', alt: 'Morundae Ocean Horizon' },
      { src: 'morundae7.jpg', alt: 'Morundae Ocean Horizon' },
    ]
  }
};

const spotTabs = document.querySelectorAll('.spot-tab[data-spot]');
const spotPanels = document.querySelectorAll('.spot-panel[data-spot-panel]');
const heroImg = document.getElementById('heroImg');
const heroTitle = document.getElementById('heroTitle');
const heroTagline = document.getElementById('heroTagline');
const prevPhotoBtn = document.getElementById('prevPhoto');
const nextPhotoBtn = document.getElementById('nextPhoto');
const photoDotsContainer = document.getElementById('photoDots');

let activeSpotKey = 'choryang';
let activePhotoIndex = 0;

function renderPhotoDots(total) {
  if (!photoDotsContainer) return;
  photoDotsContainer.innerHTML = '';

  for (let i = 0; i < total; i += 1) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `spot-dot${i === activePhotoIndex ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Show photo ${i + 1}`);
    dot.addEventListener('click', () => {
      // Menentukan arah geser berdasarkan posisi dot yang diklik
      const direction = i < activePhotoIndex ? 'prev' : 'next';
      activePhotoIndex = i;
      updateSpotDisplay(direction);
    });
    photoDotsContainer.appendChild(dot);
  }
}

function updateSpotDisplay(direction = 'next') {
  const spot = spotGalleryData[activeSpotKey];
  if (!spot) return;

  const photos = spot.photos;
  activePhotoIndex = ((activePhotoIndex % photos.length) + photos.length) % photos.length;
  const currentPhoto = photos[activePhotoIndex];

  spotTabs.forEach((tab) => {
    const isSelected = tab.dataset.spot === activeSpotKey;
    tab.classList.toggle('active', isSelected);
    tab.setAttribute('aria-selected', String(isSelected));
  });

  spotPanels.forEach((panel) => {
    panel.classList.toggle('active', panel.dataset.spotPanel === activeSpotKey);
  });

  if (heroTitle) heroTitle.textContent = spot.title;
  if (heroTagline) heroTagline.textContent = spot.tagline;
  if (heroImg && currentPhoto) {
    heroImg.src = currentPhoto.src;
    heroImg.alt = currentPhoto.alt;

    // Reset class animasi dulu lalu paksa browser reflow agar animasi terputar ulang
    heroImg.classList.remove('slide-next', 'slide-prev', 'is-sliding');
    void heroImg.offsetWidth;
    heroImg.classList.add(direction === 'prev' ? 'slide-prev' : 'slide-next');
  }

  renderPhotoDots(photos.length);
}

spotTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeSpotKey = tab.dataset.spot;
    activePhotoIndex = 0; // mulai dari foto pertama di tempat baru
    updateSpotDisplay('next');
  });
});

prevPhotoBtn?.addEventListener('click', () => {
  activePhotoIndex -= 1;
  updateSpotDisplay('prev');
});

nextPhotoBtn?.addEventListener('click', () => {
  activePhotoIndex += 1;
  updateSpotDisplay('next');
});

updateSpotDisplay('next');

// 2. Lightbox Modal (supports .gallery-item, .zoomable, and hero image)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightboxFromSrc(src, altText, captionText) {
  if (!lightbox || !lightboxImg || !src) return;
  lightboxImg.src = src;
  lightboxImg.alt = altText || '';
  if (lightboxCaption) lightboxCaption.textContent = captionText || altText || '';
  lightbox.classList.add('active');
}

function openLightboxItem(item) {
  const img = item.querySelector('img');
  const title = item.querySelector('h4')?.textContent || '';
  if (!img) return;
  openLightboxFromSrc(img.src, img.alt, title || img.alt);
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('active');
  if (lightboxImg) {
    lightboxImg.removeAttribute('src');
    lightboxImg.alt = '';
  }
}

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => openLightboxItem(item));
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightboxItem(item);
    }
  });
});

document.querySelectorAll('.zoomable').forEach((img) => {
  img.addEventListener('click', () => {
    openLightboxFromSrc(img.src, img.alt, img.alt);
  });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox?.classList.contains('active')) {
    closeLightbox();
  }
});

// 3. Interactive Map Destination Switcher
const spotButtons = document.querySelectorAll('.map-spot-btn');
const busanMap = document.getElementById('busanMap');
const mapDesc = document.getElementById('mapHighlightDesc');

spotButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    spotButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const lat = parseFloat(btn.dataset.lat);
    const lng = parseFloat(btn.dataset.lng);
    if (mapDesc) mapDesc.textContent = btn.dataset.desc || '';

    if (busanMap && !Number.isNaN(lat) && !Number.isNaN(lng)) {
      const minLng = (lng - 0.01).toFixed(4);
      const minLat = (lat - 0.006).toFixed(4);
      const maxLng = (lng + 0.01).toFixed(4);
      const maxLat = (lat + 0.006).toFixed(4);
      const bbox = `${minLng}%2C${minLat}%2C${maxLng}%2C${maxLat}`;
      busanMap.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(4)}%2C${lng.toFixed(4)}`;
    }
  });
});

/* =========================================
   AUTO-SWITCH SPOT TAB DARI URL (?spot=...)
========================================= */
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const targetSpot = params.get('spot');

  if (!targetSpot) return;

  const targetTab = document.querySelector(`.spot-tab[data-spot="${targetSpot}"]`);
  if (targetTab) {
    targetTab.click();
  }
});
