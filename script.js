/* =========================================================
   MUHAMMED SHIBIN K. — PORTFOLIO INTERACTIVITY & DATA
========================================================= */

(() => {
  'use strict';

  /* -------------------------------------------------------
     1. DATA DEFINITIONS (Canonical, no invented claims)
  ------------------------------------------------------- */
  const EXPERTISE_ITEMS = [
    {
      title: 'Graphic Design',
      desc: 'Concept-driven visual identities, typography systems, and impactful layouts built to communicate clearly and memorably.',
      image: 'assets/images/proj-institute-ad.jpg',
    },
    {
      title: 'Multimedia Design',
      desc: 'Blending motion, photography, graphics, and sound into cohesive digital experiences across platforms.',
      image: 'assets/images/media-cinema-set.jpg',
    },
    {
      title: 'Advertising Design',
      desc: 'Campaign key visuals and promotional compositions engineered to capture attention and elevate brand presence.',
      image: 'assets/images/proj-food-ad.jpg',
    },
    {
      title: 'Social Media Creatives',
      desc: 'Scroll-stopping visual series, grid-coherent stories, and timely promotional posts tailored for digital audiences.',
      image: 'assets/images/proj-product-promo.jpg',
    },
    {
      title: 'Photography',
      desc: 'Deliberate framing, dramatic lighting, and mood-driven compositions across commercial, editorial, and street subjects.',
      image: 'assets/images/media-monochrome-arch.svg',
    },
    {
      title: 'Videography',
      desc: 'Cinematic camera movement, atmospheric set lighting, and visual pacing tailored for brand and promotional films.',
      image: 'assets/images/proj-meeta-video.jpg',
    },
    {
      title: 'Video Editing',
      desc: 'Rhythmic storytelling through seamless cuts, visual continuity, pacing, and colour-consistent narrative flow.',
      image: 'assets/images/proj-institute-video.svg',
    },
    {
      title: 'Product Promotion',
      desc: 'Highlighting material texture, silhouette, and desirability through elevated studio lighting and graphic framing.',
      image: 'assets/images/proj-product-promo.jpg',
    },
    {
      title: 'Visual Storytelling',
      desc: 'Translating abstract ideas and brand values into emotionally resonant visual narratives.',
      image: 'assets/images/proj-film-promo.svg',
    },
    {
      title: 'Creative Concept Development',
      desc: 'Building original visual hooks, mood directions, and campaign themes from initial spark to final execution.',
      image: 'assets/images/about-studio.jpg',
    },
    {
      title: 'Magazine Layout Design',
      desc: 'Editorial grid architecture, expressive mastheads, balanced negative space, and tactile typographic hierarchy.',
      image: 'assets/images/proj-magazine-cover.svg',
    },
    {
      title: 'Promotional Content Creation',
      desc: 'End-to-end visual assets designed for institutional launches, commercial offers, and brand storytelling.',
      image: 'assets/images/proj-food-ad.jpg',
    },
  ];

  // Note: `tools` is intentionally omitted unless explicitly supplied.
  const PROJECTS = [
    {
      id: 'institute-ad-video',
      title: 'Institute Advertisement Video',
      category: 'Video & Motion / Advertising',
      filterKey: 'video',
      spanClass: 'span-7',
      isPortrait: false,
      preview: 'assets/images/proj-institute-video.svg',
      description:
        'A dynamic promotional advertisement video crafted to highlight the institute’s learning environment, vision, and student journey with cinematic clarity.',
      concept:
        'Centered on forward momentum—combining warm architectural light, crisp narrative pacing, and rhythmic visual transitions to inspire prospective learners.',
      tools: null,
    },
    {
      id: 'meeta-promo-video',
      title: 'MEETA Company Promotional Video',
      category: 'Video & Motion / Corporate Promo',
      filterKey: 'video',
      spanClass: 'span-5',
      isPortrait: false,
      preview: 'assets/images/proj-meeta-video.jpg',
      description:
        'A sleek promotional film presenting MEETA Company’s identity, precision capabilities, and forward-looking presence.',
      concept:
        'Uses high-contrast architectural visuals and kinetic light-trail energy to convey scale, reliability, and contemporary industrial craft.',
      tools: null,
    },
    {
      id: 'institute-ad-design',
      title: 'Institute Advertisement Design',
      category: 'Advertising Design',
      filterKey: 'advertising',
      spanClass: 'span-5',
      isPortrait: false,
      preview: 'assets/images/proj-institute-ad.jpg',
      description:
        'A structured advertising visual system designed for institutional outreach, blending bold typographic hierarchy with clean informational clarity.',
      concept:
        'Swiss-inspired grid discipline paired with an energetic focal accent colour so key campaign messaging reads effortlessly from a distance.',
      tools: null,
    },
    {
      id: 'film-promo-designs',
      title: 'Film Promotion Designs',
      category: 'Advertising / Key Art',
      filterKey: 'advertising',
      spanClass: 'span-7',
      isPortrait: true,
      preview: 'assets/images/proj-film-promo.svg',
      description:
        'Atmospheric film promotion visuals and key art compositions created to establish genre mood, intrigue, and memorable theatrical identity.',
      concept:
        'Built around dramatic negative space, neo-noir silhouette lighting, and disciplined billing typography to evoke emotion in a single frame.',
      tools: null,
    },
    {
      id: 'product-promo-designs',
      title: 'Product Promotional Designs',
      category: 'Product Promotion',
      filterKey: 'commercial',
      spanClass: 'span-4',
      isPortrait: false,
      preview: 'assets/images/proj-product-promo.jpg',
      description:
        'Commercial promotional visuals designed to spotlight product form, surface detail, and premium brand positioning.',
      concept:
        'Dark tactile backdrops and razor-sharp rim lighting isolate the product silhouette, creating luxury depth without visual clutter.',
      tools: null,
    },
    {
      id: 'food-ad-design',
      title: 'Food Advertisement Design',
      category: 'Advertising / Food Promotion',
      filterKey: 'commercial',
      spanClass: 'span-4',
      isPortrait: false,
      preview: 'assets/images/proj-food-ad.jpg',
      description:
        'Appetite-driven commercial food advertising creatives crafted to showcase freshness, texture, and culinary warmth.',
      concept:
        'Warm amber backlighting against dark charcoal stone creates rich contrast that makes culinary textures and steam pop off the canvas.',
      tools: null,
    },
    {
      id: 'magazine-cover-design',
      title: 'Magazine Cover Design',
      category: 'Editorial / Magazine Layout',
      filterKey: 'editorial',
      spanClass: 'span-4',
      isPortrait: true,
      preview: 'assets/images/proj-magazine-cover.svg',
      description:
        'An editorial magazine cover layout exploring bold masthead typography, balanced white space, and contemporary visual culture.',
      concept:
        'Contrasts classic serif authority with geometric monochrome composition and a sharp vermilion focal anchor for immediate newsstand presence.',
      tools: null,
    },
  ];

  const MULTIMEDIA_ITEMS = [
    {
      id: 'cinema-production-rig',
      title: 'Soundstage Camera & Lighting Study',
      categoryLabel: 'VIDEO PRODUCTION',
      filterKey: 'video-production',
      image: 'assets/images/media-cinema-set.jpg',
      isVideo: true,
      isWide: true,
      description:
        'Behind-the-scenes cinema rig setup balancing cool cyan ambient haze with warm tungsten key lighting for commercial storytelling.',
    },
    {
      id: 'monochrome-architecture',
      title: 'Shadows in Motion — Monochrome Study',
      categoryLabel: 'PHOTOGRAPHY',
      filterKey: 'photography',
      image: 'assets/images/media-monochrome-arch.svg',
      isVideo: false,
      isWide: false,
      description:
        'High-contrast architectural street photography exploring geometry, solitary scale, and natural directional light.',
    },
    {
      id: 'prism-refraction-study',
      title: 'Spectral Prism — Light Experiment',
      categoryLabel: 'VISUAL EXPERIMENT',
      filterKey: 'experiments',
      image: 'assets/images/media-light-study.svg',
      isVideo: false,
      isWide: false,
      description:
        'Experimental studio study investigating optical refraction, colour dispersion, and sharp contrast on dark surfaces.',
    },
    {
      id: 'meeta-motion-frame',
      title: 'Kinetic Light Trails — Promotional Reel',
      categoryLabel: 'VIDEO PRODUCTION',
      filterKey: 'video-production',
      image: 'assets/images/proj-meeta-video.jpg',
      isVideo: true,
      isWide: false,
      description:
        'Selected motion sequence frame from corporate promotional production combining architectural scale with dynamic motion.',
    },
    {
      id: 'culinary-lighting-frame',
      title: 'Editorial Culinary Backlight Study',
      categoryLabel: 'PHOTOGRAPHY',
      filterKey: 'photography',
      image: 'assets/images/proj-food-ad.jpg',
      isVideo: false,
      isWide: false,
      description:
        'Commercial tabletop lighting study emphasizing steam, surface sheen, and rich dark-luxury tonal balance.',
    },
  ];

  /* -------------------------------------------------------
     2. DOM REFERENCES
  ------------------------------------------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const liveClock = document.getElementById('liveClock');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const cursorFollower = document.querySelector('.cursor-follower');

  const expertiseCounter = document.getElementById('expertiseCounter');
  const expertiseFocusCard = document.getElementById('expertiseFocusCard');
  const expertisePreviewImg = document.getElementById('expertisePreviewImg');
  const expertiseTag = document.getElementById('expertiseTag');
  const expertiseTitle = document.getElementById('expertiseTitle');
  const expertiseDesc = document.getElementById('expertiseDesc');
  const expertiseBtns = document.querySelectorAll('.expertise-item');

  const projectsGrid = document.getElementById('projectsGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  const multimediaGrid = document.getElementById('multimediaGrid');
  const mediaFilterBtns = document.querySelectorAll('.media-filter-btn');

  const projectModal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalProjectImg = document.getElementById('modalProjectImg');
  const modalProjectCategory = document.getElementById('modalProjectCategory');
  const modalProjectTitle = document.getElementById('modalProjectTitle');
  const modalProjectDesc = document.getElementById('modalProjectDesc');
  const modalProjectConcept = document.getElementById('modalProjectConcept');
  const modalToolsBlock = document.getElementById('modalToolsBlock');
  const modalProjectTools = document.getElementById('modalProjectTools');
  const modalPrevBtn = document.getElementById('modalPrevBtn');
  const modalNextBtn = document.getElementById('modalNextBtn');

  const mediaLightbox = document.getElementById('mediaLightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxMotionBadge = document.getElementById('lightboxMotionBadge');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const toastBanner = document.getElementById('toastBanner');
  const copyrightYear = document.getElementById('copyrightYear');

  let activeProjectIndex = 0;
  let toastTimeout = null;

  /* -------------------------------------------------------
     3. LIVE CLOCK & COPYRIGHT YEAR
  ------------------------------------------------------- */
  function updateClock() {
    if (!liveClock) return;
    const now = new Date();
    liveClock.textContent = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }
  updateClock();
  setInterval(updateClock, 15000);

  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

  /* -------------------------------------------------------
     4. HEADER CONTRAST & ACTIVE NAV TRACKING
  ------------------------------------------------------- */
  const sections = document.querySelectorAll('main > section');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');

  function updateHeaderTheme() {
    if (!siteHeader) return;
    const headerMid = siteHeader.offsetHeight / 2;
    let isLight = false;

    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= headerMid && rect.bottom >= headerMid) {
        if (sec.classList.contains('section-light')) {
          isLight = true;
        }
        const id = sec.getAttribute('id');
        navLinks.forEach((link) => {
          const href = link.getAttribute('href').replace('#', '');
          link.classList.toggle('is-active', href === id);
        });
      }
    });

    siteHeader.classList.toggle('is-light-nav', isLight);
  }

  window.addEventListener('scroll', updateHeaderTheme, { passive: true });
  updateHeaderTheme();

  /* -------------------------------------------------------
     5. MOBILE NAVIGATION DRAWER
  ------------------------------------------------------- */
  function setMobileMenu(open) {
    if (!mobileMenuToggle || !mobileDrawer) return;
    mobileMenuToggle.classList.toggle('is-open', open);
    mobileMenuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('modal-open', open);
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setMobileMenu(!isOpen);
    });
  }

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* -------------------------------------------------------
     6. CUSTOM CURSOR FOLLOWER (Desktop Pointer)
  ------------------------------------------------------- */
  if (cursorFollower && window.matchMedia('(hover: hover)').matches) {
    window.addEventListener(
      'mousemove',
      (e) => {
        cursorFollower.classList.add('is-visible');
        cursorFollower.style.left = `${e.clientX}px`;
        cursorFollower.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      cursorFollower.classList.remove('is-visible');
    });

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('a, button, .project-card, .media-card')) {
        cursorFollower.classList.add('is-hovering');
      } else {
        cursorFollower.classList.remove('is-hovering');
      }
    });
  }

  /* -------------------------------------------------------
     7. SCROLL REVEAL OBSERVER
  ------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  function observeReveals(root = document) {
    root.querySelectorAll('.reveal-up, .reveal-scale').forEach((el) => {
      revealObserver.observe(el);
    });
  }
  observeReveals();

  /* -------------------------------------------------------
     8. INTERACTIVE EXPERTISE DIAL & SWITCHER
  ------------------------------------------------------- */
  function selectExpertise(index) {
    const item = EXPERTISE_ITEMS[index];
    if (!item) return;

    expertiseBtns.forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const formattedIndex = String(index + 1).padStart(2, '0');
    if (expertiseCounter) {
      expertiseCounter.innerHTML = `<span class="counter-current">${formattedIndex}</span><span class="counter-total">/12</span>`;
    }

    if (expertiseFocusCard) {
      expertiseFocusCard.classList.add('is-switching');
      setTimeout(() => {
        if (expertisePreviewImg) {
          expertisePreviewImg.src = item.image;
          expertisePreviewImg.alt = `${item.title} visual preview`;
        }
        if (expertiseTag) expertiseTag.textContent = `DISCIPLINE ${formattedIndex}`;
        if (expertiseTitle) expertiseTitle.textContent = item.title;
        if (expertiseDesc) expertiseDesc.textContent = item.desc;
        expertiseFocusCard.classList.remove('is-switching');
      }, 140);
    }
  }

  expertiseBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);
      selectExpertise(idx);
    });
  });

  /* -------------------------------------------------------
     9. FEATURED PROJECTS RENDERING & FILTERING
  ------------------------------------------------------- */
  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered =
      filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterKey === filter);

    projectsGrid.innerHTML = filtered
      .map((project, idx) => {
        const displayIdx = String(PROJECTS.indexOf(project) + 1).padStart(2, '0');
        // When filtered to fewer items, keep clean 6-col layout on desktop
        const span = filter === 'all' ? project.spanClass : 'span-6';
        const portraitClass = project.isPortrait ? 'is-portrait' : '';

        return `
          <article class="project-card ${span} ${portraitClass} reveal-up" style="transition-delay: ${
          idx * 45
        }ms">
            <div class="project-card-media">
              <img src="${project.preview}" alt="${project.title}" loading="lazy" />
              <span class="project-cat-badge">${project.category}</span>
            </div>
            <div class="project-card-body">
              <div class="project-meta-row">
                <h3 class="project-title">${project.title}</h3>
                <span class="project-index">${displayIdx}/07</span>
              </div>
              <p class="project-desc">${project.description}</p>
              <div class="project-concept-box">
                <strong>Creative Concept</strong>
                <span>${project.concept}</span>
              </div>
              ${
                project.tools
                  ? `<div class="project-tools-line"><small>Tools: ${project.tools}</small></div>`
                  : ''
              }
              <div class="project-card-footer">
                <button class="view-project-btn" data-project-id="${project.id}">
                  <span>View Project</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    observeReveals(projectsGrid);
  }

  renderProjects('all');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProjects(btn.dataset.filter);
    });
  });

  /* -------------------------------------------------------
     10. PROJECT DETAIL MODAL
  ------------------------------------------------------- */
  function openProjectModal(projectId) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    activeProjectIndex = idx;
    populateProjectModal(PROJECTS[idx]);
    projectModal.classList.add('is-open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalCloseBtn.focus();
  }

  function populateProjectModal(project) {
    modalProjectImg.src = project.preview;
    modalProjectImg.alt = project.title;
    modalProjectCategory.textContent = project.category;
    modalProjectTitle.textContent = project.title;
    modalProjectDesc.textContent = project.description;
    modalProjectConcept.textContent = project.concept;

    if (project.tools) {
      modalToolsBlock.hidden = false;
      modalProjectTools.textContent = project.tools;
    } else {
      modalToolsBlock.hidden = true;
      modalProjectTools.textContent = '';
    }
  }

  function closeProjectModal() {
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  if (projectsGrid) {
    projectsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.view-project-btn');
      if (btn) {
        openProjectModal(btn.dataset.projectId);
      }
    });
  }

  if (modalPrevBtn) {
    modalPrevBtn.addEventListener('click', () => {
      activeProjectIndex = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
      populateProjectModal(PROJECTS[activeProjectIndex]);
    });
  }

  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => {
      activeProjectIndex = (activeProjectIndex + 1) % PROJECTS.length;
      populateProjectModal(PROJECTS[activeProjectIndex]);
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  /* -------------------------------------------------------
     11. PHOTOGRAPHY & MULTIMEDIA GALLERY + LIGHTBOX
  ------------------------------------------------------- */
  function renderMultimedia(filter = 'all') {
    if (!multimediaGrid) return;
    const filtered =
      filter === 'all'
        ? MULTIMEDIA_ITEMS
        : MULTIMEDIA_ITEMS.filter((item) => item.filterKey === filter);

    multimediaGrid.innerHTML = filtered
      .map((item) => {
        const wideClass = filter === 'all' && item.isWide ? 'is-wide' : '';
        return `
          <article class="media-card ${wideClass} reveal-up" data-media-id="${item.id}" tabindex="0" role="button" aria-label="Inspect ${item.title}">
            <div class="media-thumb">
              <img src="${item.image}" alt="${item.title}" loading="lazy" />
              ${
                item.isVideo
                  ? `<span class="media-play-indicator" aria-hidden="true">▶</span>`
                  : ''
              }
            </div>
            <div class="media-card-info">
              <div>
                <span class="media-type-tag">${item.categoryLabel}</span>
                <h3>${item.title}</h3>
              </div>
              <span class="media-inspect-cue">${item.isVideo ? 'PREVIEW REEL ↗' : 'INSPECT ↗'}</span>
            </div>
          </article>
        `;
      })
      .join('');

    observeReveals(multimediaGrid);
  }

  renderMultimedia('all');

  mediaFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mediaFilterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderMultimedia(btn.dataset.mediaFilter);
    });
  });

  function openMediaLightbox(mediaId) {
    const item = MULTIMEDIA_ITEMS.find((m) => m.id === mediaId);
    if (!item) return;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxCategory.textContent = item.categoryLabel;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.description;
    lightboxMotionBadge.hidden = !item.isVideo;

    mediaLightbox.classList.add('is-open');
    mediaLightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    lightboxCloseBtn.focus();
  }

  function closeMediaLightbox() {
    mediaLightbox.classList.remove('is-open');
    mediaLightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  if (multimediaGrid) {
    multimediaGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.media-card');
      if (card) openMediaLightbox(card.dataset.mediaId);
    });
    multimediaGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.media-card');
        if (card) {
          e.preventDefault();
          openMediaLightbox(card.dataset.mediaId);
        }
      }
    });
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeMediaLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeMediaLightbox);

  /* Global ESC Handler for Modals & Mobile Drawer */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal.classList.contains('is-open')) closeProjectModal();
      if (mediaLightbox.classList.contains('is-open')) closeMediaLightbox();
      if (mobileDrawer.classList.contains('is-open')) setMobileMenu(false);
    }
  });

  /* -------------------------------------------------------
     12. CONTACT FORM & PLACEHOLDER LINK TOASTS
  ------------------------------------------------------- */
  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBanner.classList.remove('is-visible');
    }, 3600);
  }

  document.querySelectorAll('.placeholder-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const label = link.dataset.placeholderLabel || 'Contact link';
      showToast(`${label} placeholder — add your official URL or email in index.html.`);
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      formStatus.classList.remove('is-success', 'is-error');

      if (!name || !email || !message) {
        formStatus.textContent = 'Please complete your name, email address, and project details.';
        formStatus.classList.add('is-error');
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.classList.add('is-error');
        return;
      }

      formStatus.textContent =
        'Thank you! Inquiry prepared — connect a form service or email endpoint to receive live submissions.';
      formStatus.classList.add('is-success');
      contactForm.reset();
    });
  }
})();
