/**
 * Ibtisam Academy — Main JavaScript
 * Navbar · Smooth Scroll · Stats · Testimonials · FAQ · Contact · Pricing · AOS
 */

(function () {
  'use strict';

  /* ---------- Utility: Debounce & Throttle ---------- */
  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function throttle(fn, limit) {
    let inThrottle;
    return function (...args) {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => { inThrottle = false; }, limit);
      }
    };
  }

  /* ---------- Navbar: Scroll Effect & Mobile Menu ---------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navOverlay = document.getElementById('navOverlay');
  const navLinks = document.querySelectorAll('.navbar__link');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  }

  function openMenu() {
    navMenu.classList.add('open');
    navOverlay.classList.add('active');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    navMenu.classList.remove('open');
    navOverlay.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  function toggleMenu() {
    if (navMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  navToggle.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', closeMenu);

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
      navLinks.forEach(function (l) { l.classList.remove('active'); });
      link.classList.add('active');
    });
  });

  window.addEventListener('scroll', throttle(handleNavbarScroll, 100));
  handleNavbarScroll();

  /* ---------- Smooth Scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const offset = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---------- Active Nav Link on Scroll ---------- */
  const sections = document.querySelectorAll('section[id]');

  function highlightNavLink() {
    const scrollPos = window.scrollY + navbar.offsetHeight + 100;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', throttle(highlightNavLink, 150));

  /* ---------- Animated Stats Counter ---------- */
  const statNumbers = document.querySelectorAll('.stat-card__number');
  let statsAnimated = false;

  function formatNumber(num) {
    if (num >= 1000) {
      return num.toLocaleString('en-US');
    }
    return num.toString();
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = formatNumber(current) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = formatNumber(target) + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  function initStatsObserver() {
    const statsSection = document.getElementById('stats');
    if (!statsSection || statNumbers.length === 0) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !statsAnimated) {
          statsAnimated = true;
          statNumbers.forEach(function (el) {
            animateCounter(el);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  }

  initStatsObserver();

  /* ---------- Testimonial Slider ---------- */
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  const dotsContainer = document.getElementById('testimonialDots');

  if (track && prevBtn && nextBtn && dotsContainer) {
    const cards = track.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let slidesPerView = 1;
    let totalSlides = 0;
    let autoplayTimer = null;

    function getSlidesPerView() {
      const width = window.innerWidth;
      if (width >= 993) return 3;
      if (width >= 769) return 2;
      return 1;
    }

    function getTotalSlides() {
      return Math.ceil(cards.length / slidesPerView);
    }

    function buildDots() {
      dotsContainer.innerHTML = '';
      totalSlides = getTotalSlides();

      if (totalSlides <= 1) {
        dotsContainer.style.display = 'none';
        return;
      }

      dotsContainer.style.display = 'flex';

      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = 'testimonials__dot' + (i === currentIndex ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Go to testimonial group ' + (i + 1));
        dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
        dot.addEventListener('click', function () {
          goToSlide(i);
          resetAutoplay();
        });
        dotsContainer.appendChild(dot);
      }
    }

    function updateSlider() {
      slidesPerView = getSlidesPerView();
      totalSlides = getTotalSlides();

      if (slidesPerView >= 3) {
        track.style.transform = 'none';
        track.classList.remove('slider-active');
        prevBtn.parentElement.style.display = 'none';
        return;
      }

      track.classList.add('slider-active');
      prevBtn.parentElement.style.display = 'flex';

      if (currentIndex >= totalSlides) {
        currentIndex = 0;
      }

      const cardWidth = cards[0].offsetWidth;
      const offset = currentIndex * slidesPerView * cardWidth;
      track.style.transform = 'translateX(-' + offset + 'px)';

      const dots = dotsContainer.querySelectorAll('.testimonials__dot');
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === currentIndex);
        dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
      });
    }

    function goToSlide(index) {
      currentIndex = index;
      if (currentIndex < 0) currentIndex = totalSlides - 1;
      if (currentIndex >= totalSlides) currentIndex = 0;
      updateSlider();
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    function startAutoplay() {
      stopAutoplay();
      if (slidesPerView < 3) {
        autoplayTimer = setInterval(nextSlide, 5000);
      }
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function resetAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    prevBtn.addEventListener('click', function () {
      prevSlide();
      resetAutoplay();
    });

    nextBtn.addEventListener('click', function () {
      nextSlide();
      resetAutoplay();
    });

    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);

    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
        resetAutoplay();
      }
    }, { passive: true });

    window.addEventListener('resize', debounce(function () {
      buildDots();
      updateSlider();
      resetAutoplay();
    }, 250));

    buildDots();
    updateSlider();
    startAutoplay();
  }

  /* ---------- FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq__question');

    question.addEventListener('click', function () {
      const isActive = item.classList.contains('active');

      faqItems.forEach(function (other) {
        other.classList.remove('active');
        other.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Pricing Toggle ---------- */
  const pricingToggle = document.getElementById('pricingToggle');
  const monthlyLabel = document.getElementById('monthlyLabel');
  const yearlyLabel = document.getElementById('yearlyLabel');
  const priceAmounts = document.querySelectorAll('.pricing-card__amount');

  if (pricingToggle) {
    let isYearly = false;

    function updatePricing() {
      priceAmounts.forEach(function (el) {
        const price = isYearly ? el.getAttribute('data-yearly') : el.getAttribute('data-monthly');
        el.textContent = '$' + price;
      });

      pricingToggle.setAttribute('aria-checked', isYearly ? 'true' : 'false');
      monthlyLabel.classList.toggle('active', !isYearly);
      yearlyLabel.classList.toggle('active', isYearly);
    }

    pricingToggle.addEventListener('click', function () {
      isYearly = !isYearly;
      updatePricing();
    });

    updatePricing();
  }

  /* ---------- Contact Form Validation ---------- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    const fields = {
      name: {
        el: document.getElementById('name'),
        error: document.getElementById('nameError'),
        validate: function (val) {
          if (!val.trim()) return 'Name is required.';
          if (val.trim().length < 2) return 'Name must be at least 2 characters.';
          return '';
        }
      },
      email: {
        el: document.getElementById('email'),
        error: document.getElementById('emailError'),
        validate: function (val) {
          if (!val.trim()) return 'Email is required.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Please enter a valid email address.';
          return '';
        }
      },
      subject: {
        el: document.getElementById('subject'),
        error: document.getElementById('subjectError'),
        validate: function (val) {
          if (!val.trim()) return 'Subject is required.';
          if (val.trim().length < 3) return 'Subject must be at least 3 characters.';
          return '';
        }
      },
      message: {
        el: document.getElementById('message'),
        error: document.getElementById('messageError'),
        validate: function (val) {
          if (!val.trim()) return 'Message is required.';
          if (val.trim().length < 10) return 'Message must be at least 10 characters.';
          return '';
        }
      }
    };

    function validateField(key) {
      const field = fields[key];
      const error = field.validate(field.el.value);
      field.error.textContent = error;
      field.el.classList.toggle('error', error !== '');
      return error === '';
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener('blur', function () {
        validateField(key);
      });

      fields[key].el.addEventListener('input', function () {
        if (fields[key].el.classList.contains('error')) {
          validateField(key);
        }
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let isValid = true;
      Object.keys(fields).forEach(function (key) {
        if (!validateField(key)) isValid = false;
      });

      if (!isValid) return;

      contactForm.querySelector('button[type="submit"]').disabled = true;
      contactForm.querySelector('button[type="submit"]').textContent = 'Sending...';

      setTimeout(function () {
        contactForm.reset();
        Object.keys(fields).forEach(function (key) {
          fields[key].el.classList.remove('error');
          fields[key].error.textContent = '';
        });

        formSuccess.hidden = false;
        contactForm.querySelector('button[type="submit"]').disabled = false;
        contactForm.querySelector('button[type="submit"]').textContent = 'Send Message';

        setTimeout(function () {
          formSuccess.hidden = true;
        }, 6000);
      }, 1200);
    });
  }

  /* ---------- Newsletter Form (Footer) ---------- */
  const newsletterForm = document.getElementById('newsletterForm');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        input.value = '';
        input.placeholder = 'Subscribed! Thank you.';
        setTimeout(function () {
          input.placeholder = 'Your email';
        }, 3000);
      }
    });
  }

  /* ---------- AOS Initialization ---------- */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: function () {
        return window.innerWidth < 320;
      }
    });
  }

  /* ---------- Resize Handler ---------- */
  window.addEventListener('resize', debounce(function () {
    if (window.innerWidth >= 992 && navMenu.classList.contains('open')) {
      closeMenu();
    }

    if (typeof AOS !== 'undefined') {
      AOS.refresh();
    }
  }, 250));

})();
