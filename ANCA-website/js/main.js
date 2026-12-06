/**
 * ANCA — Master JavaScript Framework
 * "Learning Today, Leading Forever"
 */

document.addEventListener('DOMContentLoaded', function () {
  initNavbar();
  initCursorAura();
  initScrollReveal();
  initCounters();
  initEnquiryModal();
  initLightbox();
  initBackToTop();
  initTabs();
  initFilters();
  initAutoReviews();
  initEventSlideshows();
});

/* --- NAVBAR & MOBILE MENU --- */
function initNavbar() {
  const nav = document.querySelector('.site-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(navLinks.classList.contains('active')));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target)) {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Active page highlight
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  const menuToggle = document.querySelector('.menu-toggle');
  if (navLinks) {
    navLinks.classList.toggle('active');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(navLinks.classList.contains('active')));
  }
}

/* --- CURSOR AURA --- */
function initCursorAura() {
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const aura = document.createElement('div');
    aura.className = 'cursor-aura';
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(aura);
    document.body.appendChild(dot);

    let mouseX = -100, mouseY = -100;
    let auraX = -100, auraY = -100;

    window.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function renderAura() {
      auraX += (mouseX - auraX) * 0.18;
      auraY += (mouseY - auraY) * 0.18;
      aura.style.left = auraX + 'px';
      aura.style.top = auraY + 'px';
      requestAnimationFrame(renderAura);
    }
    renderAura();

    document.querySelectorAll('a, button, .living-card, .rank-card, .gallery-item, .capsule-card, input, select, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => aura.classList.add('active'));
      el.addEventListener('mouseleave', () => aura.classList.remove('active'));
    });
  }
}

/* --- SCROLL REVEAL --- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));
}

/* --- ANIMATED COUNTERS --- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          // Ease out cubic
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          const current = (target * easeProgress);

          el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = isDecimal ? target.toFixed(1) : target;
          }
        }

        requestAnimationFrame(updateCounter);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* --- ADMISSION ENQUIRY MODAL & FORM --- */
function initEnquiryModal() {
  const modal = document.getElementById('enquiryModal');

  if (modal) {
    window.addEventListener('click', (e) => {
      if (e.target === modal) closeEnquiry();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeEnquiry();
    });
  }

  document.querySelectorAll('.enquiry-form').forEach(form => {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const submitBtn = form.querySelector('.submit-enquiry');
      const originalText = submitBtn.innerHTML;
      const field = (name) => form.querySelector(`#${name}`) || form.querySelector(`#${name}Modal`);

      const data = {
        studentName: field('studentName')?.value?.trim() || '',
        parentName: field('parentName')?.value?.trim() || '',
        phone: field('phone')?.value?.trim() || '',
        whatsapp: field('whatsapp')?.value?.trim() || '',
        email: field('email')?.value?.trim() || '',
        previousClass: field('previousClass')?.value || '',
        school: field('school')?.value?.trim() || '',
        percentage: field('percentage')?.value?.trim() || '',
        course: field('course')?.value || '',
        batch: field('batch')?.value || '',
        notes: field('notes')?.value?.trim() || ''
      };

      if (!data.studentName) {
        showToast('Please enter the student\'s name', 'error');
        return;
      }

      if (!/^\d{10}$/.test(data.phone.replace(/[^0-9]/g, ''))) {
        showToast('Please enter a valid 10-digit mobile number', 'error');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Submitting Application...';

      try {
        const fd = new FormData();
        Object.keys(data).forEach(k => fd.append(k, data[k]));

        const res = await fetch('https://script.google.com/macros/s/AKfycbyHCzLJv_zVVpj7RRF_0Brmq1jKqRgU9Dq5MlT_Zf17SfJ9ZbyINXhEbmqe7fG2dpog/exec', {
          method: 'POST',
          body: fd,
          mode: 'no-cors'
        });

        showToast('Thank you! Your enquiry has been received. Our counselors will contact you shortly.', 'success');
        form.reset();
        setTimeout(closeEnquiry, 1800);
      } catch (err) {
        console.warn('Form submission fallback:', err);
        // Instant WhatsApp fallback option
        const waMsg = encodeURIComponent(`Hello ANCA Admissions Team,\n\nI would like to enquire for admission.\nName: ${data.studentName}\nParent: ${data.parentName}\nPhone: ${data.phone}\nCourse: ${data.course}\nClass: ${data.previousClass}\nNotes: ${data.notes}`);
        const waUrl = `https://wa.me/919136925961?text=${waMsg}`;
        window.open(waUrl, '_blank');
        showToast('Enquiry transferred to WhatsApp for instant confirmation!', 'success');
        form.reset();
        closeEnquiry();
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  });
}

function openEnquiry(courseName) {
  const modal = document.getElementById('enquiryModal');
  if (modal) {
    modal.style.display = 'flex';
    if (courseName) {
      const courseSelect = document.getElementById('course') || document.getElementById('courseModal');
      if (courseSelect) {
        for (let opt of courseSelect.options) {
          if (opt.text.toLowerCase().includes(courseName.toLowerCase()) || opt.value.toLowerCase().includes(courseName.toLowerCase())) {
            courseSelect.value = opt.value;
            break;
          }
        }
      }
    }
  }
}

function closeEnquiry() {
  const modal = document.getElementById('enquiryModal');
  if (modal) modal.style.display = 'none';
}

/* --- LIGHTBOX MODAL --- */
let lightboxGallery = [];
let lightboxIndex = 0;

function ensureLightboxNav(lb) {
  let prevBtn = lb.querySelector('.lightbox-prev');
  let nextBtn = lb.querySelector('.lightbox-next');
  if (!prevBtn) {
    prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'lightbox-nav lightbox-prev';
    prevBtn.setAttribute('aria-label', 'Previous photo');
    prevBtn.innerHTML = '‹';
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stepLightbox(-1);
    });
    lb.appendChild(prevBtn);
  }
  if (!nextBtn) {
    nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'lightbox-nav lightbox-next';
    nextBtn.setAttribute('aria-label', 'Next photo');
    nextBtn.innerHTML = '›';
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stepLightbox(1);
    });
    lb.appendChild(nextBtn);
  }
  return { prevBtn, nextBtn };
}

function renderLightboxFrame() {
  const lb = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!lb || !img || !lightboxGallery.length) return;

  const current = lightboxGallery[lightboxIndex];
  img.src = current.src;
  img.alt = current.caption || 'ANCA Campus Moment';
  if (cap) {
    const prefix = lightboxGallery.length > 1 ? `(${lightboxIndex + 1} / ${lightboxGallery.length}) ` : '';
    cap.textContent = prefix + (current.caption || '');
  }

  const { prevBtn, nextBtn } = ensureLightboxNav(lb);
  const showNav = lightboxGallery.length > 1 ? 'inline-flex' : 'none';
  prevBtn.style.display = showNav;
  nextBtn.style.display = showNav;
}

function stepLightbox(direction) {
  if (lightboxGallery.length <= 1) return;
  lightboxIndex = (lightboxIndex + direction + lightboxGallery.length) % lightboxGallery.length;
  renderLightboxFrame();
}

function initLightbox() {
  const lb = document.getElementById('lightboxModal');
  if (!lb) return;

  ensureLightboxNav(lb);

  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target.classList.contains('close-lightbox')) {
      closeLightbox();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (lb.style.display !== 'flex') return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (e.key === 'ArrowRight') {
      stepLightbox(1);
    }
  });
}

function openLightbox(src, caption, galleryItems, startIndex = 0) {
  const lb = document.getElementById('lightboxModal');
  if (!lb) return;

  if (Array.isArray(galleryItems) && galleryItems.length > 0) {
    lightboxGallery = galleryItems;
    lightboxIndex = Math.max(0, Math.min(startIndex, galleryItems.length - 1));
  } else {
    lightboxGallery = [{ src, caption }];
    lightboxIndex = 0;
  }

  renderLightboxFrame();
  lb.style.display = 'flex';
}

function closeLightbox() {
  const lb = document.getElementById('lightboxModal');
  if (lb) lb.style.display = 'none';
}

/* --- BACK TO TOP --- */
function initBackToTop() {
  const btn = document.querySelector('.floating-scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --- TAB SWITCHER --- */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      const parent = btn.closest('.tabs-wrapper') || btn.parentElement || document;

      parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const content = document.getElementById(targetId);
      if (content) content.classList.add('active');
    });
  });
}

/* --- FILTERS (GALLERY & CAPSULES) --- */
function initFilters() {
  // Gallery
  const gBtns = document.querySelectorAll('.gallery-filter-btn');
  const gItems = document.querySelectorAll('.gallery-item');
  gBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      gBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      gItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Concept Capsules
  const cBtns = document.querySelectorAll('.capsule-filter-btn');
  const cCards = document.querySelectorAll('.capsule-card');
  cBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      cCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-topic') === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --- TOAST NOTIFICATIONS --- */
function showToast(message, type = 'info') {
  let toast = document.getElementById('anca-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'anca-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 90px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: rgba(14, 42, 71, 0.95);
      color: #fff;
      padding: 14px 28px;
      border-radius: 9999px;
      border: 1px solid rgba(212, 166, 74, 0.5);
      box-shadow: 0 10px 30px rgba(0,0,0,0.4);
      backdrop-filter: blur(12px);
      font-size: 0.95rem;
      z-index: 99999;
      opacity: 0;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
      text-align: center;
      max-width: 90vw;
    `;
    document.body.appendChild(toast);
  }

  if (type === 'error') {
    toast.style.borderColor = '#ef4444';
  } else if (type === 'success') {
    toast.style.borderColor = '#10b981';
  } else {
    toast.style.borderColor = 'rgba(212, 166, 74, 0.5)';
  }

  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 4000);
}


/* --- AUTOMATIC REVIEWS CAROUSEL --- */
function initAutoReviews() {
  const viewport = document.querySelector('.reviews-scroll-viewport');
  const track = viewport ? viewport.querySelector('.reviews-grid') : null;
  if (!viewport || !track) return;

  const desktop = window.matchMedia('(min-width: 801px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let originals = [];

  function clearClones() {
    track.querySelectorAll('[data-review-clone="true"]').forEach(clone => clone.remove());
  }

  function setupCarousel() {
    clearClones();
    track.style.removeProperty('--review-shift');
    track.style.removeProperty('--review-duration');

    if (!desktop.matches || reducedMotion.matches) return;

    originals = Array.from(track.children);
    originals.forEach(card => {
      const clone = card.cloneNode(true);
      clone.dataset.reviewClone = 'true';
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button, input, select, textarea').forEach(control => {
        control.setAttribute('tabindex', '-1');
      });
      track.appendChild(clone);
    });

    requestAnimationFrame(() => {
      const firstClone = track.querySelector('[data-review-clone="true"]');
      if (!firstClone) return;
      const shift = firstClone.offsetLeft - track.children[0].offsetLeft;
      track.style.setProperty('--review-shift', `${-shift}px`);
      track.style.setProperty('--review-duration', `${Math.max(48, shift / 34)}s`);
    });
  }

  viewport.addEventListener('mouseenter', () => viewport.classList.add('is-paused'));
  viewport.addEventListener('mouseleave', () => viewport.classList.remove('is-paused'));
  viewport.addEventListener('focusin', () => viewport.classList.add('is-paused'));
  viewport.addEventListener('focusout', () => viewport.classList.remove('is-paused'));
  window.addEventListener('resize', setupCarousel);
  desktop.addEventListener('change', setupCarousel);
  reducedMotion.addEventListener('change', setupCarousel);
  setupCarousel();
}

/* --- AUTO-SLIDING EVENT GALLERIES --- */
function initEventSlideshows() {
  const cards = document.querySelectorAll('[data-event-slideshow]');
  if (!cards.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  cards.forEach((card, cardIdx) => {
    const viewport = card.querySelector('.event-slideshow-viewport');
    const track = card.querySelector('.event-slideshow-track');
    const slides = track ? Array.from(track.querySelectorAll('.event-slide')) : [];
    if (!viewport || !track || slides.length === 0) return;

    const counterEl = card.querySelector('.event-slide-counter');
    const captionEl = card.querySelector('.event-slideshow-caption');
    const dotsContainer = card.querySelector('.event-slide-dots');
    const prevBtn = card.querySelector('.event-slide-arrow.prev');
    const nextBtn = card.querySelector('.event-slide-arrow.next');
    const defaultCaption = captionEl ? captionEl.textContent : '';
    const intervalMs = parseInt(card.getAttribute('data-interval') || '3200', 10);

    let currentIndex = 0;
    let timerId = null;
    let isHovered = false;
    let isInView = true;

    const galleryItems = slides.map(slide => {
      const img = slide.querySelector('img');
      return {
        src: img ? img.getAttribute('src') : '',
        caption: slide.getAttribute('data-caption') || (img ? img.getAttribute('alt') : '') || defaultCaption
      };
    });

    // Build dots dynamically to match exact slide count
    let dots = [];
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = idx === 0 ? 'event-slide-dot active' : 'event-slide-dot';
        dot.setAttribute('aria-label', `Show slide ${idx + 1} of ${slides.length}`);
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          goTo(idx);
          restartTimer();
        });
        dotsContainer.appendChild(dot);
        dots.push(dot);
      });
    }

    function updateUI() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      if (counterEl) {
        counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
      }
      if (captionEl) {
        const slideCaption = slides[currentIndex].getAttribute('data-caption');
        if (slideCaption) captionEl.textContent = slideCaption;
      }
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }

    function goTo(index) {
      currentIndex = (index + slides.length) % slides.length;
      updateUI();
    }

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startTimer() {
      stopTimer();
      if (slides.length <= 1 || reducedMotion.matches || isHovered || !isInView) return;
      timerId = setInterval(() => {
        goTo(currentIndex + 1);
      }, intervalMs);
    }

    function restartTimer() {
      stopTimer();
      startTimer();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goTo(currentIndex - 1);
        restartTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goTo(currentIndex + 1);
        restartTimer();
      });
    }

    // Open Lightbox at current slide when clicking the photo viewport
    viewport.addEventListener('click', () => {
      openLightbox(galleryItems[currentIndex].src, galleryItems[currentIndex].caption, galleryItems, currentIndex);
    });

    // Touch swipe support
    let touchStartX = 0;
    viewport.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        goTo(currentIndex + (diff < 0 ? 1 : -1));
        restartTimer();
      }
    }, { passive: true });

    card.addEventListener('mouseenter', () => {
      isHovered = true;
      stopTimer();
    });
    card.addEventListener('mouseleave', () => {
      isHovered = false;
      startTimer();
    });
    card.addEventListener('focusin', () => {
      isHovered = true;
      stopTimer();
    });
    card.addEventListener('focusout', () => {
      isHovered = false;
      startTimer();
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          isInView = entry.isIntersecting;
          if (isInView) startTimer();
          else stopTimer();
        });
      }, { threshold: 0.15 });
      observer.observe(card);
    }

    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) stopTimer();
      else startTimer();
    });

    updateUI();
    // Stagger initial autoplay slightly across cards
    setTimeout(startTimer, cardIdx * 550);
  });
}
