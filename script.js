/**
 * Harsha Sharma — Portfolio Interactions & Animations
 */

(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const typedRoleEl = document.getElementById('typedRole');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  const savedTheme = localStorage.getItem('hs-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  } else {
    root.setAttribute('data-theme', 'dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('hs-portfolio-theme', next);
      showToast(`Switched to ${next} mode`);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('open', open);
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setMobileMenu(false);
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Animated Typing Subtitle in Hero
     ------------------------------------------------------------------------ */
  const focusPhrases = [
    'Java & Problem Solving',
    'Object-Oriented Design',
    'AI & Generative AI',
    'DBMS & Clean Code',
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typedRoleEl && !prefersReducedMotion) {
    let phraseIdx = 0;
    let charIdx = focusPhrases[0].length;
    let deleting = true;

    const tick = () => {
      const target = focusPhrases[phraseIdx];

      if (deleting) {
        charIdx--;
        typedRoleEl.textContent = target.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % focusPhrases.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 34);
      } else {
        charIdx++;
        typedRoleEl.textContent = target.slice(0, charIdx);
        if (charIdx >= target.length) {
          deleting = true;
          setTimeout(tick, 1900);
          return;
        }
        setTimeout(tick, 58);
      }
    };

    setTimeout(tick, 1800);
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations & Active Nav Highlight
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     5. Certifications & Achievements Filter Tabs
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const certCards = document.querySelectorAll('#certsGrid .cert-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      certCards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Interactive Project Showcase Modal
     ------------------------------------------------------------------------ */
  const projectData = {
    pahal: {
      kicker: 'PROJECT 01 // PRIVACY & ACCESS PLATFORM',
      title: 'Pahal — User Consent & Data Permission Platform',
      desc: 'A transparent consent management platform built to empower users to review, approve, and revoke application data permissions from one clean interface.',
      highlights: [
        'Granular permission toggles across identity, telemetry, and third-party data scopes.',
        'Clear consent state tracking designed around user trust and privacy-first UX.',
        'Structured relational data model for permission logs and status updates.',
      ],
      tech: ['HTML', 'CSS', 'Java', 'MySQL', 'OOP'],
      note: 'Placeholder links are configured so you can drop in your live deployment and GitHub repo URLs anytime.',
      githubUrl: 'https://github.com/harshasharma1202-alt/pahal-consent-platform',
      demoUrl: 'https://pahal-demo.example.com',
    },
    sms: {
      kicker: 'PROJECT 02 // CORE JAVA & DBMS APPLICATION',
      title: 'Student Management System',
      desc: 'A Java-based application applying Object-Oriented Programming and DBMS concepts to create, search, update, and maintain academic student records.',
      highlights: [
        'Clean OOP class hierarchy separating student models, validation, and record operations.',
        'Supports structured CRUD workflows: add, lookup by ID, update details, and remove entries.',
        'Designed with relational SQL/MySQL schema practices for consistent data integrity.',
      ],
      tech: ['Java', 'OOP', 'DBMS', 'MySQL', 'Git'],
      note: 'Placeholder links are configured so you can drop in your live deployment and GitHub repo URLs anytime.',
      githubUrl: 'https://github.com/harshasharma1202-alt/student-management-system',
      demoUrl: 'https://student-management-demo.example.com',
    },
  };

  const modalBackdrop = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTech = document.getElementById('modalTech');
  const modalNote = document.getElementById('modalNote');
  const modalGithubLink = document.getElementById('modalGithubLink');
  const modalDemoLink = document.getElementById('modalDemoLink');

  function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data || !modalBackdrop) return;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = '';
    data.tech.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = tag;
      modalTech.appendChild(span);
    });

    modalNote.textContent = data.note;
    modalGithubLink.href = data.githubUrl;
    modalDemoLink.href = data.demoUrl;

    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains('open')) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.projectId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  // Inform cleanly when placeholder external links are clicked
  document.querySelectorAll('.placeholder-link, #modalGithubLink, #modalDemoLink').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const label = link.dataset.placeholderLabel || link.textContent.trim();
      showToast(`Placeholder link for ${label} — update the URL in index.html / script.js when live.`);
    });
  });

  /* ------------------------------------------------------------------------
     7. Copy Email & Interactive Contact Form
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.copy || 'harshasharma1202@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied!';
        showToast('Email copied to clipboard');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitFormBtn = document.getElementById('submitFormBtn');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('senderSubject').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please fill in all fields before sending your message.';
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      if (submitFormBtn) {
        submitFormBtn.disabled = true;
      }

      formStatus.className = 'form-status success';
      formStatus.textContent = `Thanks, ${name}! Your message is ready — opening your email client or saved locally.`;
      showToast('Message prepared for Harsha Sharma!');

      const mailtoBody = `Hi Harsha,\n\n${message}\n\nBest regards,\n${name} (${email})`;
      const mailtoHref = `mailto:harshasharma1202@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      setTimeout(() => {
        if (submitFormBtn) submitFormBtn.disabled = false;
        contactForm.reset();
        window.location.href = mailtoHref;
      }, 650);
    });
  }
})();
