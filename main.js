
// 1. Mobile Hamburger Toggle
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.innerHTML = isOpen ? '&times;' : '&#9776;';
  });

  // Auto-highlight active page link
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  siteNav.querySelectorAll('a').forEach((link) => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
}

// 2. Dark Mode Toggle (Module 3)
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function updateThemeIcon() {
  if (!themeToggle) return;
  themeToggle.innerHTML = root.dataset.theme === 'dark' ? '&#9728;&#65039;' : '&#127769;';
}
updateThemeIcon();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
    updateThemeIcon();
  });
}

// 3. Scroll Reveal Animation (Module 5)
document.documentElement.classList.add('js-ready');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// 4. Scroll Progress Bar & Back-to-Top Button
const progressBar = document.getElementById('progressBar');
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', () => {
  if (progressBar) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = percent + '%';
  }
  if (toTop) {
    toTop.classList.toggle('show', window.scrollY > 400);
  }
});

if (toTop) {
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* =========================================
   HERO BACKGROUND AUTO SLIDESHOW
========================================= */
document.addEventListener('DOMContentLoaded', () => {
  const heroBgImg = document.getElementById('heroBgImg');
  if (!heroBgImg) return;

  //Ganti atau kayak apa sih namanya sesuaiin sama yang di folder
  const heroSlides = [
    'firstpage.jpg',
    'murundae4.jpg',
    'f1963-9.jpg',
    'f1963-2.jpg',
    'choryang2.jpg',
    'murundae7.jpg',


  ];

  let slideIndex = 0;

setInterval(() => {
    if (heroSlides.length <= 1) return;

    slideIndex = (slideIndex + 1) % heroSlides.length;
    const nextSrc = heroSlides[slideIndex];

    heroBgImg.classList.remove('is-auto-sliding');
    void heroBgImg.offsetWidth;
    heroBgImg.src = nextSrc;
    heroBgImg.classList.add('is-auto-sliding');
  }, 2200);
});

/* =========================================
   DRAGGABLE WINTER GREETING SNOWMAN
========================================= */
document.addEventListener('DOMContentLoaded', () => {
  const snowmanWidget = document.getElementById('snowmanWidget');
  if (!snowmanWidget) return;

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  snowmanWidget.addEventListener('pointerdown', (e) => {
    isDragging = true;
    snowmanWidget.setPointerCapture(e.pointerId);

    const rect = snowmanWidget.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    snowmanWidget.style.left = `${rect.left}px`;
    snowmanWidget.style.top = `${rect.top}px`;
    snowmanWidget.style.right = 'auto';
    snowmanWidget.style.bottom = 'auto';
    snowmanWidget.classList.add('dragging');
  });

  snowmanWidget.addEventListener('pointermove', (e) => {
    if (!isDragging) return;

    const maxX = window.innerWidth - snowmanWidget.offsetWidth;
    const maxY = window.innerHeight - snowmanWidget.offsetHeight;

    const nextX = Math.max(0, Math.min(e.clientX - offsetX, maxX));
    const nextY = Math.max(0, Math.min(e.clientY - offsetY, maxY));

    snowmanWidget.style.left = `${nextX}px`;
    snowmanWidget.style.top = `${nextY}px`;
  });

  const stopDragging = (e) => {
    if (!isDragging) return;
    isDragging = false;
    snowmanWidget.classList.remove('dragging');
    if (e && snowmanWidget.hasPointerCapture?.(e.pointerId)) {
      snowmanWidget.releasePointerCapture(e.pointerId);
    }
  };

  snowmanWidget.addEventListener('pointerup', stopDragging);
  snowmanWidget.addEventListener('pointercancel', stopDragging);
});

/* =========================================
   BLUE HOUR BUSAN - SNOWFALL EFFECT
========================================= */

document.addEventListener('DOMContentLoaded', () => {

  // Avoid creating the snow layer more than once
  if (document.getElementById('snowfall-layer')) return;

  // Respect reduced-motion settings
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const snowLayer = document.createElement('div');
  snowLayer.id = 'snowfall-layer';
  snowLayer.setAttribute('aria-hidden', 'true');

  document.body.appendChild(snowLayer);

  const snowCount = window.innerWidth < 600 ? 22 : 45;

  for (let i = 0; i < snowCount; i++) {
    const snowflake = document.createElement('span');

    snowflake.className = 'snowflake';
    snowflake.textContent = '❄';

    snowflake.style.setProperty(
      '--snow-left',
      Math.random() * 100 + 'vw'
    );

    snowflake.style.setProperty(
      '--snow-size',
      (Math.random() * 12 + 8) + 'px'
    );

    snowflake.style.setProperty(
      '--snow-speed',
      (Math.random() * 9 + 8) + 's'
    );

    snowflake.style.setProperty(
      '--snow-delay',
      (-Math.random() * 15) + 's'
    );

    snowflake.style.setProperty(
      '--snow-opacity',
      (Math.random() * 0.45 + 0.25)
    );

    snowflake.style.setProperty(
      '--snow-drift',
      (Math.random() * 100 - 50) + 'px'
    );

    snowLayer.appendChild(snowflake);
  }

});

/* =========================================
   SCROLL SLIDE-DOWN (REPEAT ON SCROLL UP & DOWN)
========================================= */
document.addEventListener('DOMContentLoaded', () => {
  const downTargets = document.querySelectorAll('.reveal-down');
  if (!downTargets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    downTargets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const downObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  downTargets.forEach((el) => downObserver.observe(el));
});

/* =========================================
   CALM & AUTHENTIC WALKS: ROLL ON LOAD + REPLAY ON SCROLL
========================================= */
document.addEventListener('DOMContentLoaded', () => {
  const downTargets = document.querySelectorAll('.reveal-down');
  if (!downTargets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    downTargets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Tunggu animasi pertama kali buka selesai (~1.05s) baru aktifkan mode replay saat scroll
  setTimeout(() => {
    downTargets.forEach((el) => {
      el.classList.add('is-replaying', 'is-visible');
    });

    const downObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    downTargets.forEach((el) => downObserver.observe(el));
  }, 1050);
});

/* ==========================================
   BLUE HOUR BUSAN - WINTER SNOWMAN
   Snowman + Greetings + Movement
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  // Prevent duplicate snowmen
  if (document.getElementById("blue-hour-snowman")) return;

  // ========================================
  // 1. PAGE-SPECIFIC GREETINGS
  // ========================================

  const greetings = {
    "index.html": {
      title: "Heeey, winter explorer! ☃️",
      message: "Welcome to Blue Hour Busan! Your little winter adventure starts right here. Ready to discover some magic?"
    },

    "about.html": {
      title: "Psst... come closer! ❄️",
      message: "Every place has a story, and Busan has plenty! Let me tell you what makes our city special."
    },

    "packages.html": {
      title: "Adventure calling! 🎒",
      message: "So many places to explore! Choose your favorite adventure and let's make some unforgettable Busan memories."
    },

    "gallery.html": {
      title: "Say cheese! 📸",
      message: "Wow, look at these beautiful moments! Which Busan view would you put in your travel album?"
    },

    "contact.html": {
      title: "Oh! A visitor! 💌",
      message: "Planning a little getaway? Send us a message. I'm here to help you start your Busan journey!"
    }
  };

  const pageName =
    window.location.pathname.split("/").pop() || "index.html";

  const greeting = greetings[pageName] || greetings["index.html"];

  // ========================================
  // 2. CREATE SNOWMAN
  // ========================================

  const snowman = document.createElement("div");
  snowman.id = "blue-hour-snowman";

  snowman.innerHTML = `
    <div class="snowman-greeting">
      <strong>${greeting.title}</strong>
      <p>${greeting.message}</p>
    </div>

    <div class="snowman-character">

      <div class="snowman-arm snowman-arm-left"></div>
      <div class="snowman-arm snowman-arm-right"></div>

      <div class="snowman-head">
        <div class="snowman-hat"></div>
        <div class="snowman-eye snowman-eye-left"></div>
        <div class="snowman-eye snowman-eye-right"></div>
        <div class="snowman-nose"></div>
        <div class="snowman-smile"></div>
        <div class="snowman-cheek snowman-cheek-left"></div>
        <div class="snowman-cheek snowman-cheek-right"></div>
      </div>

      <div class="snowman-scarf"></div>

      <div class="snowman-body">
        <div class="snowman-button button-one"></div>
        <div class="snowman-button button-two"></div>
        <div class="snowman-button button-three"></div>
      </div>

      <div class="snowman-shadow"></div>

    </div>
  `;

  document.body.appendChild(snowman);

  // ========================================
  // 3. SNOWMAN MOVEMENT
  // ========================================

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;

  snowman.addEventListener("pointerdown", (event) => {

    // Only drag when interacting with the snowman,
    // not when clicking the greeting bubble
    if (event.target.closest(".snowman-greeting")) return;

    isDragging = true;

    const rect = snowman.getBoundingClientRect();

    startX = event.clientX;
    startY = event.clientY;
    initialLeft = rect.left;
    initialTop = rect.top;

    snowman.classList.add("snowman-dragging");
    snowman.setPointerCapture(event.pointerId);
  });

  snowman.addEventListener("pointermove", (event) => {

    if (!isDragging) return;

    const newLeft = initialLeft + event.clientX - startX;
    const newTop = initialTop + event.clientY - startY;

    const maxLeft = window.innerWidth - snowman.offsetWidth;
    const maxTop = window.innerHeight - snowman.offsetHeight;

    snowman.style.left =
      Math.max(0, Math.min(newLeft, maxLeft)) + "px";

    snowman.style.top =
      Math.max(0, Math.min(newTop, maxTop)) + "px";

    snowman.style.right = "auto";
    snowman.style.bottom = "auto";
  });

  function stopDragging() {
    isDragging = false;
    snowman.classList.remove("snowman-dragging");
  }

  snowman.addEventListener("pointerup", stopDragging);
  snowman.addEventListener("pointercancel", stopDragging);

  // ========================================
  // 4. SNOWMAN GREETING INTERACTION
  // ========================================

  snowman.addEventListener("click", (event) => {

    if (event.target.closest(".snowman-greeting")) return;

    snowman.classList.add("snowman-bounce");

    setTimeout(() => {
      snowman.classList.remove("snowman-bounce");
    }, 650);

  });

  // ========================================
  // 5. FLOATING SNOW EFFECT
  // ========================================

  if (!document.getElementById("winter-snow-container")) {

    const snowContainer = document.createElement("div");
    snowContainer.id = "winter-snow-container";

    document.body.appendChild(snowContainer);

    for (let i = 0; i < 35; i++) {

      const snowflake = document.createElement("span");

      snowflake.className = "winter-snowflake";
      snowflake.textContent = "❄";

      snowflake.style.left = Math.random() * 100 + "vw";
      snowflake.style.animationDuration =
        (7 + Math.random() * 10) + "s";

      snowflake.style.animationDelay =
        (Math.random() * 10) + "s";

      snowflake.style.fontSize =
        (9 + Math.random() * 13) + "px";

      snowContainer.appendChild(snowflake);
    }
  }

});
// Snow mode on and off
document.addEventListener("DOMContentLoaded", () => {
    const snowToggle = document.getElementById("snowToggle");

    if (!snowToggle) return;

    const snowText = snowToggle.querySelector(".snow-toggle-text");
    const snowIcon = snowToggle.querySelector(".snow-toggle-icon");

    // Remember the user's snow preference
    let snowEnabled = localStorage.getItem("snowEnabled") !== "false";

    function updateSnowMode() {
        // Enable or disable both snowfall effects
        document.documentElement.classList.toggle(
            "snow-disabled",
            !snowEnabled
        );

        // Update button text and icon
        if (snowText) {
            snowText.textContent = snowEnabled ? "Snow On" : "Snow Off";
        }

        if (snowIcon) {
            snowIcon.textContent = snowEnabled ? "❄" : "✦";
        }

        snowToggle.classList.toggle("is-off", !snowEnabled);
        snowToggle.setAttribute("aria-pressed", String(snowEnabled));

        localStorage.setItem("snowEnabled", String(snowEnabled));
    }

    snowToggle.addEventListener("click", () => {
        snowEnabled = !snowEnabled;
        updateSnowMode();
    });

    updateSnowMode();
});
/* =========================================
   MAP DESTINATION BUTTON SELECTION
   ========================================= */

// Select all three map destination buttons
const mapSpotButtons = document.querySelectorAll('.map-spot-btn');

// Add click functionality to each button
mapSpotButtons.forEach(button => {

    button.addEventListener('click', function () {

        // Remove active highlight from every button
        mapSpotButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        // Highlight the button that was clicked
        this.classList.add('active');

    });

});