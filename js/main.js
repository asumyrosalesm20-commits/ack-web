/* =========================================================
   ACK Web — Interactive & Gamified UI Controller
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initTabs();
  initQuickTabLinks();
  initSubfilters();
  initRoadmaps();
  initFaqs();
  initQuoteWizard();
  initLightbox();
});

/* 1. Mobile Navigation Drawer */
function initMobileNav() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* 2. Technical Catalog Tabs */
function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach((wrapper) => {
    const buttons = wrapper.querySelectorAll('[data-tab-target]');
    const panels = wrapper.querySelectorAll('[data-tab-panel]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        buttons.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        btn.classList.add('active');
        const activePanel = wrapper.querySelector(`[data-tab-panel="${target}"]`);
        if (activePanel) activePanel.classList.add('active');
      });
    });
  });
}

/* 3. Gamified 4-Level Interactive Operational Roadmap */
function initRoadmaps() {
  document.querySelectorAll('[data-roadmap]').forEach((container) => {
    const stepsDataEl = container.querySelector('[data-roadmap-json]');
    if (!stepsDataEl) return;

    let steps = [];
    try {
      steps = JSON.parse(stepsDataEl.textContent);
    } catch {
      return;
    }

    const buttons = container.querySelectorAll('[data-step-index]');
    const fill = container.querySelector('[data-progress-fill]');
    const label = container.querySelector('[data-progress-label]');
    const detailTitle = container.querySelector('[data-detail-title]');
    const detailDesc = container.querySelector('[data-detail-desc]');
    const detailChecks = container.querySelector('[data-detail-checks]');
    const badgeCode = container.querySelector('[data-badge-code]');
    const badgeTitle = container.querySelector('[data-badge-title]');
    const badgeDesc = container.querySelector('[data-badge-desc]');
    const nextBtn = container.querySelector('[data-next-step]');

    let currentIndex = 0;

    function renderStep(index) {
      currentIndex = index;
      const item = steps[index];
      if (!item) return;

      const pct = Math.round(((index + 1) / steps.length) * 100);
      if (fill) fill.style.width = `${pct}%`;
      if (label) label.textContent = `FASE ${index + 1} DE ${steps.length} · ${pct}% COMPLETADO`;

      buttons.forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
        btn.classList.toggle('completed', i < index);
      });

      if (detailTitle) detailTitle.textContent = item.title;
      if (detailDesc) detailDesc.textContent = item.desc;
      if (detailChecks) {
        detailChecks.innerHTML = item.checks.map((c) => `<li>${c}</li>`).join('');
      }
      if (badgeCode) badgeCode.textContent = item.badgeCode;
      if (badgeTitle) badgeTitle.textContent = item.badgeTitle;
      if (badgeDesc) badgeDesc.textContent = item.badgeDesc;

      if (nextBtn) {
        nextBtn.textContent =
          index < steps.length - 1 ? 'Siguiente fase →' : 'Reiniciar recorrido ↺';
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-step-index'));
        renderStep(idx);
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const next = currentIndex < steps.length - 1 ? currentIndex + 1 : 0;
        renderStep(next);
      });
    }

    renderStep(0);
  });
}

/* 4. FAQ Accordion */
function initFaqs() {
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';
    });
  });
}

/* 5. Gamified 3-Step Quote Wizard (WhatsApp + Email generator) */
function initQuoteWizard() {
  const wizard = document.querySelector('[data-quote-wizard]');
  if (!wizard) return;

  const defaultDivision = wizard.getAttribute('data-default-division') || '';

  const serviceOptions = {
    matpel: [
      {
        title: 'Servicio Integral MATPEL (Inicio a Fin)',
        desc: 'Recojo, embalaje, documentación, plan de contingencia y traslado GPS.'
      },
      {
        title: 'Transporte Terrestre Habilitado MTC',
        desc: 'Traslado de materiales peligrosos o carga industrial con seguimiento en ruta.'
      },
      {
        title: 'Acondicionamiento y Embalaje Especializado',
        desc: 'Preparación segura, rotulado y protección para mercancías críticas.'
      },
      {
        title: 'Traslado de Repuestos y Carga Minera',
        desc: 'Despacho directo a unidades mineras y almacenes industriales.'
      }
    ],
    fabricacion: [
      {
        title: 'Repuestos de Espesadores de Relaves y Concentrado',
        desc: 'Rastras, tubo torque, feedwell, tie rods, drive, corona, HPU y reductores.'
      },
      {
        title: 'Ingeniería y Diseño 3D / FRP',
        desc: 'Ingeniería inversa, cálculos estructurales FEA, techos FRP y planos CAD.'
      },
      {
        title: 'Misceláneos y Otros',
        desc: 'Rotopala, cajón distribuidor, polines, tanques a presión, engomado y HDPE.'
      },
      {
        title: 'Mantenimiento Oleohidráulico y END',
        desc: 'Bombas Warman/centrífugas, motores, cilindros y ensayos no destructivos.'
      },
      {
        title: 'Repuestos y Servicios de Línea Amarilla',
        desc: 'Blindaje 500 BHN en cucharones/tolvas, barras roladas, barrenado y NDT.'
      }
    ]
  };

  const state = {
    step: 1,
    division: defaultDivision,
    divisionLabel:
      defaultDivision === 'matpel'
        ? 'Logística & Transporte MATPEL'
        : defaultDivision === 'fabricacion'
          ? 'Fabricación y Suministro Metalmecánico'
          : '',
    service: ''
  };

  const panes = wizard.querySelectorAll('[data-wizard-pane]');
  const pills = wizard.querySelectorAll('[data-wizard-pill]');
  const divButtons = wizard.querySelectorAll('[data-select-division]');
  const serviceGrid = wizard.querySelector('[data-service-options]');
  const summaryBox = wizard.querySelector('[data-wizard-summary]');
  const inputName = wizard.querySelector('[data-w-name]');
  const inputCompany = wizard.querySelector('[data-w-company]');
  const inputDetail = wizard.querySelector('[data-w-detail]');
  const waBtn = wizard.querySelector('[data-w-whatsapp]');
  const mailBtn = wizard.querySelector('[data-w-email]');

  function showStep(stepNum) {
    state.step = stepNum;
    panes.forEach((p) => {
      p.classList.toggle('active', Number(p.getAttribute('data-wizard-pane')) === stepNum);
    });
    pills.forEach((pill) => {
      const n = Number(pill.getAttribute('data-wizard-pill'));
      pill.classList.toggle('active', n === stepNum);
      pill.classList.toggle('done', n < stepNum);
    });
    if (stepNum === 3) updateSummary();
  }

  function renderServices(divKey) {
    if (!serviceGrid) return;
    const list = serviceOptions[divKey] || [];
    serviceGrid.innerHTML = list
      .map(
        (opt) => `
      <button type="button" class="option-btn" data-service-choice="${opt.title}">
        <strong>${opt.title}</strong>
        <span>${opt.desc}</span>
      </button>
    `
      )
      .join('');

    serviceGrid.querySelectorAll('[data-service-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.service = btn.getAttribute('data-service-choice');
        serviceGrid.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        showStep(3);
      });
    });
  }

  function buildMessage() {
    const name = (inputName?.value || '').trim() || 'Cliente';
    const company = (inputCompany?.value || '').trim() || 'No especificada';
    const detail = (inputDetail?.value || '').trim() || 'Solicito información y cotización.';

    return (
      `Hola equipo ACK, solicito una cotización:\n` +
      `• División: ${state.divisionLabel || 'General'}\n` +
      `• Servicio: ${state.service || 'Por definir'}\n` +
      `• Nombre: ${name}\n` +
      `• Empresa: ${company}\n` +
      `• Detalle: ${detail}`
    );
  }

  function updateSummary() {
    if (summaryBox) {
      summaryBox.textContent = `RESUMEN LISTO → División: ${state.divisionLabel} | Servicio: ${state.service}`;
    }
    const msg = buildMessage();
    if (waBtn) {
      waBtn.href = `https://wa.me/51966741712?text=${encodeURIComponent(msg)}`;
    }
    if (mailBtn) {
      const subject = `Cotización ACK — ${state.divisionLabel}: ${state.service}`;
      mailBtn.href = `mailto:proyectos@ack-mining.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    }
  }

  divButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-select-division');
      state.division = key;
      state.divisionLabel =
        key === 'matpel'
          ? 'Logística & Transporte MATPEL'
          : 'Fabricación y Suministro Metalmecánico';
      divButtons.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      renderServices(key);
      showStep(2);
    });
  });

  wizard.querySelectorAll('[data-wizard-back]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.getAttribute('data-wizard-back'));
      showStep(target);
    });
  });

  [inputName, inputCompany, inputDetail].forEach((field) => {
    if (field) field.addEventListener('input', updateSummary);
  });

  if (defaultDivision && serviceOptions[defaultDivision]) {
    renderServices(defaultDivision);
    divButtons.forEach((b) => {
      b.classList.toggle('selected', b.getAttribute('data-select-division') === defaultDivision);
    });
    showStep(2);
  } else {
    showStep(1);
  }
}

/* 6. Interactive Photo Lightbox (Zoom & Keyboard Navigation) */
function initLightbox() {
  const items = Array.from(document.querySelectorAll('[data-lightbox-item]'));
  if (!items.length) return;

  const modal = document.createElement('div');
  modal.className = 'lightbox';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Visor de fotografía');
  modal.innerHTML = `
    <div class="lightbox-inner">
      <button type="button" class="lightbox-btn lightbox-close" data-lb-close aria-label="Cerrar">✕</button>
      <div class="lightbox-stage">
        <button type="button" class="lightbox-btn lightbox-nav lightbox-prev" data-lb-prev aria-label="Anterior">‹</button>
        <img src="" alt="" data-lb-img />
        <button type="button" class="lightbox-btn lightbox-nav lightbox-next" data-lb-next aria-label="Siguiente">›</button>
      </div>
      <div class="lightbox-bar">
        <p data-lb-caption></p>
        <span class="lightbox-counter" data-lb-counter></span>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const imgEl = modal.querySelector('[data-lb-img]');
  const captionEl = modal.querySelector('[data-lb-caption]');
  const counterEl = modal.querySelector('[data-lb-counter]');
  const closeBtn = modal.querySelector('[data-lb-close]');
  const prevBtn = modal.querySelector('[data-lb-prev]');
  const nextBtn = modal.querySelector('[data-lb-next]');

  let activeGroup = [];
  let activeIndex = 0;

  function render() {
    const current = activeGroup[activeIndex];
    if (!current) return;
    const img = current.querySelector('img');
    const src = current.getAttribute('data-lightbox-src') || (img ? img.getAttribute('src') : '');
    const caption = current.getAttribute('data-lightbox-caption') || (img ? img.getAttribute('alt') : '');
    imgEl.src = src;
    imgEl.alt = caption;
    captionEl.textContent = caption;
    counterEl.textContent = `${activeIndex + 1} / ${activeGroup.length}`;
  }

  function openLightbox(triggerEl) {
    const groupName = triggerEl.getAttribute('data-lightbox-group') || 'default';
    activeGroup = items.filter(
      (el) => (el.getAttribute('data-lightbox-group') || 'default') === groupName
    );
    activeIndex = Math.max(0, activeGroup.indexOf(triggerEl));
    render();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function step(delta) {
    if (!activeGroup.length) return;
    activeIndex = (activeIndex + delta + activeGroup.length) % activeGroup.length;
    render();
  }

  items.forEach((el) => {
    el.addEventListener('click', () => openLightbox(el));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(el);
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
}

/* 7. Quick-Access Links that scroll to #lineas and activate target tab */
function initQuickTabLinks() {
  document.querySelectorAll('[data-open-tab]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      const targetTab = trigger.getAttribute('data-open-tab');
      const tabBtn = document.querySelector(`[data-tab-target="${targetTab}"]`);
      if (tabBtn) {
        e.preventDefault();
        tabBtn.click();
        const section = document.getElementById('lineas');
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

/* 8. Gallery Subfilters (e.g., Espesadores: Todos / Fabricación / Suministro) */
function initSubfilters() {
  document.querySelectorAll('[data-subfilter-scope]').forEach((scope) => {
    const buttons = scope.querySelectorAll('[data-subfilter]');
    const cards = scope.querySelectorAll('[data-category]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-subfilter');
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const match = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  });
}
