/**
 * SHAKTI SINGH RAJPUT - CS & AI ENGINEERING PORTFOLIO
 * Interactive Engine:
 * 1. OS Window 3D Perspective Mouse Tilt & Micro-Interactions
 * 2. IntersectionObserver Viewport Section Tracker (Sync Top Nav & Side Pager)
 * 3. S&AI Pull Requests Live Search & Tag Filter (10 PRs)
 * 4. Email Clipboard Copy with Instant Feedback
 * 5. Functional Contact Form with Client-Side Validation & Mailto Prefill
 * 6. Responsive Mobile Navigation Toggle
 */

document.addEventListener('DOMContentLoaded', () => {
  initGatewayWindow();
  initSectionTracker();
  initPrFilters();
  initCopyEmail();
  initContactForm();
  initMobileNav();
  initCertModal();
});

/* ==========================================================================
   1. GATEWAY OPENING OS WINDOW INTERACTIVITY
   ========================================================================== */
function initGatewayWindow() {
  const windowWrapper = document.getElementById('opening-window');
  const windowCard = windowWrapper ? windowWrapper.querySelector('.os-window-card') : null;
  const btnOpen = document.getElementById('btn-open-portfolio');

  // Interactive 3D mouse perspective tilt on desktop
  if (windowWrapper && windowCard && window.innerWidth > 1024) {
    windowWrapper.addEventListener('mousemove', (e) => {
      const rect = windowWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      windowCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    windowWrapper.addEventListener('mouseleave', () => {
      windowCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  }

  // Window Traffic Lights Micro-Interactions
  const trafficLights = document.querySelectorAll('.window-traffic-lights .light');
  trafficLights.forEach(light => {
    light.addEventListener('click', () => {
      if (!windowCard) return;
      if (light.classList.contains('yellow')) {
        windowCard.style.transform = 'scale(0.97)';
        setTimeout(() => { windowCard.style.transform = ''; }, 300);
      } else if (light.classList.contains('green')) {
        scrollToSection('about');
      } else if (light.classList.contains('red')) {
        windowCard.style.transform = 'translateX(-6px)';
        setTimeout(() => { windowCard.style.transform = 'translateX(6px)'; }, 80);
        setTimeout(() => { windowCard.style.transform = 'translateX(-4px)'; }, 160);
        setTimeout(() => { windowCard.style.transform = ''; }, 240);
      }
    });
  });

  // Explore Dossier Button Action
  if (btnOpen) {
    btnOpen.addEventListener('click', () => {
      scrollToSection('about');
    });
  }
}

/* ==========================================================================
   2. INTERSECTION OBSERVER FOR ACTIVE SECTION TRACKING
   ========================================================================== */
function initSectionTracker() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const pagerDots = document.querySelectorAll('.pager-dot');

  if (!sections.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -40% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        setActiveSection(id);
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));

  function setActiveSection(id) {
    // Update top navigation menu links
    navLinks.forEach(link => {
      const targetSec = link.getAttribute('data-section') || link.getAttribute('href').replace('#', '');
      if (targetSec === id) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update side pager indicator dots
    pagerDots.forEach(dot => {
      const dotHref = dot.getAttribute('href').replace('#', '');
      if (dotHref === id) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }
}

function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   3. S&AI PULL REQUESTS SEARCH & CATEGORY FILTER
   ========================================================================== */
function initPrFilters() {
  const searchBox = document.getElementById('pr-search-box');
  const filterPills = document.querySelectorAll('#pr-filter-pills .filter-pill');
  const prCards = document.querySelectorAll('.pr-item-card');

  if (!prCards.length) return;

  let activeCategory = 'all';
  let searchQuery = '';

  function applyPrFilters() {
    prCards.forEach(card => {
      const task = (card.getAttribute('data-task') || '').toLowerCase();
      const tags = (card.getAttribute('data-tags') || '').toLowerCase();
      const text = card.textContent.toLowerCase();

      const matchesCategory = (activeCategory === 'all') || tags.includes(activeCategory);
      const matchesSearch = !searchQuery || task.includes(searchQuery) || text.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // Search input event
  if (searchBox) {
    searchBox.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyPrFilters();
    });
  }

  // Filter button clicks
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.getAttribute('data-filter');
      applyPrFilters();
    });
  });
}

/* ==========================================================================
   4. QUICK EMAIL COPY TO CLIPBOARD
   ========================================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById('btn-copy-email');
  const label = document.getElementById('copy-btn-label');
  const emailVal = document.getElementById('email-text-val');

  if (!copyBtn || !emailVal) return;

  copyBtn.addEventListener('click', async () => {
    const textToCopy = emailVal.textContent.trim();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      
      const originalText = label.textContent;
      label.textContent = '✓ Copied!';
      copyBtn.style.background = 'var(--status-green)';
      copyBtn.style.color = '#fff';

      setTimeout(() => {
        label.textContent = originalText;
        copyBtn.style.background = '';
        copyBtn.style.color = '';
      }, 2400);
    } catch (err) {
      console.error('Copy failed:', err);
      label.textContent = 'Failed';
      setTimeout(() => { label.textContent = 'Copy Email'; }, 2000);
    }
  });
}

/* ==========================================================================
   5. INTERACTIVE CONTACT FORM WITH MAILTO DISPATCH
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const successBanner = document.getElementById('form-success-banner');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Name validation
    if (!nameInput.value.trim()) {
      nameError.style.display = 'block';
      nameInput.style.borderColor = '#ef4444';
      isValid = false;
    } else {
      nameError.style.display = 'none';
      nameInput.style.borderColor = '';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailError.style.display = 'block';
      emailInput.style.borderColor = '#ef4444';
      isValid = false;
    } else {
      emailError.style.display = 'none';
      emailInput.style.borderColor = '';
    }

    // Message validation
    if (!messageInput.value.trim()) {
      messageError.style.display = 'block';
      messageInput.style.borderColor = '#ef4444';
      isValid = false;
    } else {
      messageError.style.display = 'none';
      messageInput.style.borderColor = '';
    }

    if (!isValid) return;

    // Format mailto link
    const recipient = 'shaktikumarsingh19300@gmail.com';
    const subject = encodeURIComponent(subjectInput.value.trim() || 'Portfolio Contact Inquiry');
    const bodyText = `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}`;
    const body = encodeURIComponent(bodyText);

    const mailtoUrl = `mailto:${recipient}?subject=${subject}&body=${body}`;

    if (successBanner) {
      successBanner.style.display = 'block';
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 500);
    } else {
      window.location.href = mailtoUrl;
    }
  });
}

/* ==========================================================================
   6. RESPONSIVE MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   7. CERTIFICATE MODAL LIGHTBOX
   ========================================================================== */
function initCertModal() {
  const modal = document.getElementById('cert-modal');
  if (!modal) return;

  const openBtn = document.getElementById('btn-open-cert-modal');
  const thumbBtn = document.getElementById('cert-thumb-btn');
  const closeBtn = document.getElementById('cert-modal-close');

  function openModal() {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (thumbBtn) thumbBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}
