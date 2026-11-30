/**
 * SHAKTI KUMAR SINGH — PROFESSIONAL CS & AI PORTFOLIO
 * Interactive Engine:
 * - 3D Perspective Tilt on Gateway OS Window
 * - Terminal Typewriter Effect
 * - Staged Page-by-Page Viewport Intersection Observers (Top Nav & Side Pager)
 * - Keyboard (ArrowUp / ArrowDown / PageUp / PageDown) Navigation
 * - Chilin' Spice Theme Switcher (Dark & Warm Sandstone Light)
 * - One-Click Clipboard Copy
 * - Interactive Contact Form Dispatch
 * - Responsive Mobile Drawer Navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  initGatewayWindow();
  initTerminalTypewriter();
  initSectionObservers();
  initSmoothNav();
  initKeyboardNavigation();
  initThemeToggle();
  initClipboardCopy();
  initContactDispatch();
  initMobileNav();
});

/* ==========================================================================
   1. GATEWAY OS WINDOW 3D PERSPECTIVE & MICRO-INTERACTIONS
   ========================================================================== */
function initGatewayWindow() {
  const windowWrapper = document.getElementById('opening-window');
  const windowCard = windowWrapper ? windowWrapper.querySelector('.os-window-card') : null;
  const btnOpen = document.getElementById('btn-open-portfolio');
  const scrollHint = document.querySelector('.scroll-down-hint');

  // Subtle 3D perspective tilt on desktop
  if (windowWrapper && windowCard && window.innerWidth > 1024) {
    windowWrapper.addEventListener('mousemove', (e) => {
      const rect = windowWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5; // Subtle max 5 deg
      const rotateY = ((x - centerX) / centerX) * 5;

      windowCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    windowWrapper.addEventListener('mouseleave', () => {
      windowCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  }

  // Window Traffic Light Controls
  const trafficLights = document.querySelectorAll('.window-traffic-lights .light');
  trafficLights.forEach(light => {
    light.addEventListener('click', () => {
      if (!windowCard) return;
      if (light.classList.contains('yellow')) {
        windowCard.style.transform = 'scale(0.97)';
        setTimeout(() => {
          windowCard.style.transform = '';
        }, 280);
      } else if (light.classList.contains('green')) {
        scrollToSection('about');
      } else if (light.classList.contains('red')) {
        windowCard.style.transform = 'translateX(-6px)';
        setTimeout(() => { windowCard.style.transform = 'translateX(6px)'; }, 70);
        setTimeout(() => { windowCard.style.transform = 'translateX(-4px)'; }, 140);
        setTimeout(() => { windowCard.style.transform = ''; }, 210);
      }
    });
  });

  // CTA Click handlers
  if (btnOpen) {
    btnOpen.addEventListener('click', () => scrollToSection('about'));
  }

  if (scrollHint) {
    scrollHint.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToSection('about');
    });
  }
}

/* ==========================================================================
   2. TERMINAL TYPEWRITER EFFECT
   ========================================================================== */
function initTerminalTypewriter() {
  const target = document.getElementById('gateway-typed-text');
  if (!target) return;

  const commands = [
    'python3 -m unittest discover -s course-labs/r33-t041 -p "test_*.py"',
    'pytest course-labs/r33-t050/test_pipeline.py --tb=short',
    'python3 -c "from pipeline import SafePretrainedPipeline; print(\'No Pickle!\')"',
    'git status --short # All 10 tasks committed and verified clean'
  ];

  let commandIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 75;

  function typeLoop() {
    const currentText = commands[commandIdx];

    if (isDeleting) {
      target.textContent = currentText.substring(0, charIdx - 1);
      charIdx--;
      delay = 35;
    } else {
      target.textContent = currentText.substring(0, charIdx + 1);
      charIdx++;
      delay = 60 + Math.random() * 40;
    }

    if (!isDeleting && charIdx === currentText.length) {
      delay = 2400; // Pause at end of command
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      commandIdx = (commandIdx + 1) % commands.length;
      delay = 500;
    }

    setTimeout(typeLoop, delay);
  }

  setTimeout(typeLoop, 800);
}

/* ==========================================================================
   3. SECTION INTERSECTION OBSERVERS (TOP NAV & SIDE PAGER)
   ========================================================================== */
function initSectionObservers() {
  const sections = document.querySelectorAll('.page-view');
  const navLinks = document.querySelectorAll('.nav-link');
  const pagerDots = document.querySelectorAll('.pager-dot');

  if (!sections.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-35% 0px -45% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        updateActiveStates(activeId);
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  function updateActiveStates(currentId) {
    // Update Top Navigation
    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      if (href === currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update Side Pager Dots
    pagerDots.forEach(dot => {
      const href = dot.getAttribute('href').replace('#', '');
      if (href === currentId) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }
}

/* ==========================================================================
   4. SMOOTH SCROLL NAVIGATION HELPER
   ========================================================================== */
function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const topOffset = sectionId === 'gateway' ? 0 : 64;
  const elementPosition = target.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - topOffset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
}

function initSmoothNav() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault();
        scrollToSection(targetId);

        // Close mobile nav if open
        const navMenu = document.getElementById('nav-menu');
        const mobileToggle = document.getElementById('mobile-nav-toggle');
        if (navMenu && navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });
}

/* ==========================================================================
   5. KEYBOARD PAGE PAGING (ArrowUp / ArrowDown / PageUp / PageDown)
   ========================================================================== */
function initKeyboardNavigation() {
  const sectionIds = ['gateway', 'about', 'skills', 'contributions', 'projects', 'education', 'contact'];

  window.addEventListener('keydown', (e) => {
    // Don't intercept when user is typing in forms
    const activeTagName = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    if (activeTagName === 'input' || activeTagName === 'textarea' || activeTagName === 'select') {
      return;
    }

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      navigateToNextSection(1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      navigateToNextSection(-1);
    }
  });

  function navigateToNextSection(direction) {
    const currentScroll = window.pageYOffset + 120;
    let currentIndex = 0;

    sectionIds.forEach((id, idx) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= currentScroll) {
        currentIndex = idx;
      }
    });

    const nextIndex = Math.max(0, Math.min(sectionIds.length - 1, currentIndex + direction));
    scrollToSection(sectionIds[nextIndex]);
  }
}

/* ==========================================================================
   6. THEME TOGGLE (CHILIN' SPICE DARK & WARM SANDSTONE LIGHT)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Restore saved preference or system preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    body.classList.remove('theme-dark');
    body.classList.add('theme-light');
  } else {
    body.classList.add('theme-dark');
    body.classList.remove('theme-light');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      if (body.classList.contains('theme-dark')) {
        body.classList.remove('theme-dark');
        body.classList.add('theme-light');
        localStorage.setItem('portfolio-theme', 'light');
      } else {
        body.classList.remove('theme-light');
        body.classList.add('theme-dark');
        localStorage.setItem('portfolio-theme', 'dark');
      }
    });
  }
}

/* ==========================================================================
   7. ONE-CLICK CLIPBOARD COPY
   ========================================================================== */
function initClipboardCopy() {
  const copyBtn = document.getElementById('btn-copy-email');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const textToCopy = copyBtn.getAttribute('data-clipboard') || 'shaktikumarsingh19300@gmail.com';
    const copyLabel = copyBtn.querySelector('.copy-text');

    try {
      await navigator.clipboard.writeText(textToCopy);
      if (copyLabel) {
        const originalText = copyLabel.textContent;
        copyLabel.textContent = 'Copied!';
        copyBtn.style.borderColor = 'var(--accent-green)';
        copyBtn.style.color = 'var(--accent-green)';

        setTimeout(() => {
          copyLabel.textContent = originalText;
          copyBtn.style.borderColor = '';
          copyBtn.style.color = '';
        }, 2000);
      }
    } catch (err) {
      console.warn('Clipboard write failed, using prompt fallback', err);
      window.prompt('Copy email address:', textToCopy);
    }
  });
}

/* ==========================================================================
   8. INTERACTIVE CONTACT FORM DISPATCH (MAILTO GENERATOR)
   ========================================================================== */
function initContactDispatch() {
  const form = document.getElementById('contact-dispatch-form');
  const statusMsg = document.getElementById('dispatch-status-msg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !message) {
      if (statusMsg) {
        statusMsg.className = 'dispatch-status-msg error';
        statusMsg.textContent = 'Please fill out your name and message summary.';
      }
      return;
    }

    const emailRecipient = 'shaktikumarsingh19300@gmail.com';
    const fullSubject = encodeURIComponent(`[Portfolio Dispatch] ${subject} from ${name}`);
    const fullBody = encodeURIComponent(
      `Hello Shakti,\n\n${message}\n\nBest regards,\n${name}\n(Sent via Portfolio Contact Form)`
    );

    const mailtoUrl = `mailto:${emailRecipient}?subject=${fullSubject}&body=${fullBody}`;

    if (statusMsg) {
      statusMsg.className = 'dispatch-status-msg success';
      statusMsg.textContent = 'Opening your email client with pre-formatted dispatch...';
    }

    // Trigger user's default email client
    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 400);
  });
}

/* ==========================================================================
   9. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.contains('open');
    if (isOpen) {
      navMenu.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    } else {
      navMenu.classList.add('open');
      toggleBtn.setAttribute('aria-expanded', 'true');
    }
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
      navMenu.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}
