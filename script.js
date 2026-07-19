/* ================================================
   PORTFOLIO — JavaScript
   Navigation, scroll animations, and interactions
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ===== HEADER SCROLL EFFECT =====
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 60) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
    lastScroll = currentScroll;
  });

  // ===== MOBILE HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('open');
      hamburger.classList.toggle('active');
    });
  }

  // Close menu on link click
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      if (hamburger) hamburger.classList.remove('active');
    });
  });

  // ===== ACTIVE NAV LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function setActiveNav() {
    const scrollY = window.scrollY + 150;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNav);

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = document.querySelectorAll(
    '.about__content, .about__tools, .service-card, .project-card, ' +
    '.cta-section__container, .contact__left, .contact__right, ' +
    '.work__header'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== STAGGER SERVICE CARDS =====
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
  });

  // ===== STAGGER PROJECT CARDS =====
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.12}s`;
  });

  // ===== TECH BAR — DUPLICATE FOR INFINITE SCROLL =====
  const techbarInner = document.querySelector('.techbar__inner');
  if (techbarInner) {
    const items = techbarInner.innerHTML;
    techbarInner.innerHTML = items + items;
  }

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerOffset = 72;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== PLACEHOLDER IMAGE GENERATION =====
  // Generate placeholder images for missing assets
  function createPlaceholderImage(element, width, height, bgColor, text) {
    if (element && !element.complete || (element && element.naturalWidth === 0)) {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');

      // Background
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      // Text
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.font = `bold ${Math.floor(width / 12)}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, width / 2, height / 2);

      element.src = canvas.toDataURL();
    }
  }

  // Wait a moment, then check for broken images
  setTimeout(() => {
    const heroImg = document.getElementById('heroImage');
    const tracksyImg = document.getElementById('tracksyImg');
    const storelyImg = document.getElementById('storelyImg');

    if (heroImg && heroImg.naturalWidth === 0) {
      createPlaceholderImage(heroImg, 600, 720, '#8B6914', 'Profile Photo');
    }
    if (tracksyImg && tracksyImg.naturalWidth === 0) {
      createPlaceholderImage(tracksyImg, 800, 440, '#2a2a2a', 'Tracksy Dashboard');
    }
    if (storelyImg && storelyImg.naturalWidth === 0) {
      createPlaceholderImage(storelyImg, 800, 440, '#1a3a4a', 'Storely App');
    }
  }, 500);

  // Handle image errors globally
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function () {
      const width = this.parentElement.offsetWidth || 400;
      const height = this.parentElement.offsetHeight || 300;
      createPlaceholderImage(this, width, height, '#555', this.alt || 'Image');
    });
  });

  // ===== COUNTER ANIMATION =====
  function animateCounters() {
    const stats = document.querySelectorAll('.stat__number');
    stats.forEach(stat => {
      const text = stat.textContent;
      const match = text.match(/(\d+)/);
      if (!match) return;

      const target = parseInt(match[1]);
      const suffix = text.replace(match[1], '').trim();
      let current = 0;
      const increment = Math.ceil(target / 40);
      const duration = 1500;
      const stepTime = duration / (target / increment);

      // Store original HTML to preserve accent span
      const hasAccent = stat.querySelector('.text-accent');

      function updateCounter() {
        current += increment;
        if (current >= target) {
          current = target;
          stat.innerHTML = `${current}<span class="text-accent">+</span>`;
          return;
        }
        stat.innerHTML = `${current}<span class="text-accent">+</span>`;
        requestAnimationFrame(() => setTimeout(updateCounter, stepTime));
      }

      // Reset
      stat.innerHTML = `0<span class="text-accent">+</span>`;
      updateCounter();
    });
  }

  // Trigger counter animation when stats are visible
  const statsSection = document.querySelector('.hero__stats');
  if (statsSection) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counterObserver.observe(statsSection);
  }
});
