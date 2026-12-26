/**
 * All Repositories (#act-5): 3D Concave Amphitheater Wall of ALL 21 GitHub Repositories
 * - Pure white canvas with an enveloping 3D concave curve wrapping inward toward the viewer
 * - Scroll-triggered right-to-center staggered arrival animation when scrolling into #act-5
 * - ZERO cursor hover deflection so edge cards remain rock-steady, easy to aim, and clickable
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ALL_GITHUB_REPOS, OFFICIAL_BRAND_STORE_URL, webPhoto } from '../data/catalog.js';
import { IS_SCREENSHOT_MODE, prefersReducedMotion } from '../state/store.js';

export function initAct5Lineup({ onScrollToTop, onNavigateToSection } = {}) {
  const sectionEl = document.getElementById('act-5');
  const stageEl = document.getElementById('catalog-3d-stage');
  const ringEl = document.getElementById('catalog-grid-mount');
  const controlsEl = document.getElementById('catalog-3d-controls');
  const mobileCtaEl = document.getElementById('catalog-mobile-cta');
  const topBtn = document.getElementById('footer-top-btn');

  const count = ALL_GITHUB_REPOS.length;
  if (mobileCtaEl) {
    mobileCtaEl.innerHTML = `
      <p class="catalog-mobile-cta__copy">
        Explore all ${count} open-source tools, RL experiments, and utilities on GitHub.
      </p>
      <a
        href="${OFFICIAL_BRAND_STORE_URL}"
        target="_blank"
        rel="noopener noreferrer"
        class="gs-btn-primary catalog-mobile-cta__btn gs-pressable"
      >
        <span>Open GitHub Repositories (${count})</span>
        <span class="gs-outbound-arrow" aria-hidden="true">↗</span>
      </a>
    `;
  }

  if (!ringEl || !stageEl || count === 0) {
    return {
      getSectionElement: () => sectionEl,
      destroy: () => {},
    };
  }

  const COLS = count > 21 && count % 3 === 0 ? count / 3 : 7;
  const ROWS = Math.ceil(count / COLS);
  const COL_STEP_DEG = COLS >= 8 ? 9.4 : 10.6;

  let currentYaw = 0;
  let targetYaw = 0;
  let radiusPx = 940;
  let rowGapPx = 198;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartYaw = 0;
  let dragMoved = 0;
  let hasArrived = IS_SCREENSHOT_MODE || prefersReducedMotion();

  const panelEls = [];
  const panelProgress = new Array(count).fill(hasArrived ? 1 : 0);
  let arrivalTl = null;
  let arrivalSt = null;
  let countBadgeEl = null;
  let prevBtn = null;
  let nextBtn = null;

  if (controlsEl) {
    controlsEl.innerHTML = `
      <span class="catalog-3d-controls__hint">CLICK ANY REPO</span>
      <div class="catalog-3d-controls__nav">
        <button
          type="button"
          class="catalog-3d-controls__btn gs-pressable"
          id="catalog-3d-prev"
          aria-label="Pan concave wall left"
        >←</button>
        <button
          type="button"
          class="catalog-3d-controls__counter gs-pressable"
          id="catalog-3d-counter"
          aria-label="Center concave repository wall"
        >${count} REPOS</button>
        <button
          type="button"
          class="catalog-3d-controls__btn gs-pressable"
          id="catalog-3d-next"
          aria-label="Pan concave wall right"
        >→</button>
      </div>
    `;
    countBadgeEl = controlsEl.querySelector('#catalog-3d-counter');
    prevBtn = controlsEl.querySelector('#catalog-3d-prev');
    nextBtn = controlsEl.querySelector('#catalog-3d-next');
  }

  ringEl.innerHTML = '';

  ALL_GITHUB_REPOS.forEach((repo, idx) => {
    const col = idx % COLS;
    const row = Math.floor(idx / COLS);
    const panel = document.createElement('a');
    panel.className = `catalog-concave-panel${repo.image ? '' : ' catalog-concave-panel--typographic'}`;
    panel.id = `catalog-card-${repo.id}`;
    panel.href = repo.url;
    panel.target = '_blank';
    panel.rel = 'noopener noreferrer';
    panel.dataset.col = String(col);
    panel.dataset.row = String(row);
    panel.setAttribute('aria-label', `${repo.title} (${repo.language}) — Open on GitHub`);

    const numLabel = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
    const mediaHtml = repo.image
      ? `<div class="catalog-concave-panel__media">
          <img
            class="catalog-concave-panel__img"
            src="${webPhoto(repo.image)}"
            alt="${repo.title}"
            draggable="false"
            decoding="async"
          />
        </div>`
      : `<div class="catalog-concave-panel__media catalog-concave-panel__media--plate">
          <span class="catalog-concave-panel__plate-tag">${repo.tag}</span>
          <span class="catalog-concave-panel__plate-name">${repo.title}</span>
          <p class="catalog-concave-panel__plate-desc">${repo.description}</p>
        </div>`;

    panel.innerHTML = `
      ${mediaHtml}
      <div class="catalog-concave-panel__body">
        <div class="catalog-concave-panel__meta">
          <span class="catalog-concave-panel__index">${numLabel}</span>
          <span class="catalog-concave-panel__stack">${repo.language}</span>
        </div>
        <div class="catalog-concave-panel__footer">
          <h3 class="catalog-concave-panel__title">${repo.title}</h3>
          <span class="catalog-concave-panel__arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    `;

    panel.addEventListener('click', (e) => {
      if (dragMoved > 8) {
        e.preventDefault();
        return;
      }
      if (e.shiftKey && repo.sectionId) {
        e.preventDefault();
        onNavigateToSection?.(`#${repo.sectionId}`);
      }
    });

    ringEl.appendChild(panel);
    panelEls.push(panel);
  });

  function updateMetrics() {
    const rect = stageEl.getBoundingClientRect();
    const w = rect.width || window.innerWidth || 1280;
    const isMobile = w < 768;
    radiusPx = isMobile ? Math.max(480, w * 1.2) : Math.max(820, Math.min(1120, w * 0.78));
    rowGapPx = isMobile ? 164 : Math.max(176, Math.min(204, w * 0.14));
  }

  function renderConcaveWall(yawDeg) {
    ringEl.style.transform = `translate3d(0, 0, ${radiusPx.toFixed(1)}px) rotateY(${yawDeg.toFixed(2)}deg) translate3d(0, 0, ${(-radiusPx).toFixed(1)}px)`;

    const midCol = (COLS - 1) / 2;
    const midRow = (ROWS - 1) / 2;

    panelEls.forEach((panel, idx) => {
      const col = idx % COLS;
      const row = Math.floor(idx / COLS);
      const colAngle = (col - midCol) * COL_STEP_DEG;
      const rowY = (row - midRow) * rowGapPx;

      const prog = panelProgress[idx];
      const enterX = (1 - prog) * 340;

      panel.style.transform = `translate3d(${enterX.toFixed(1)}px, ${rowY.toFixed(1)}px, ${radiusPx.toFixed(1)}px) rotateY(${(-colAngle).toFixed(2)}deg) translate3d(0, 0, ${(-radiusPx).toFixed(1)}px)`;
      panel.style.opacity = prog.toFixed(3);
    });
  }

  function triggerArrivalFromRight() {
    if (hasArrived) return;
    hasArrived = true;

    const proxies = panelEls.map((_, idx) => ({ p: 0, idx }));
    arrivalTl = gsap.timeline({
      onUpdate: () => {
        renderConcaveWall(currentYaw);
      },
    });

    proxies.forEach((proxy, idx) => {
      const col = idx % COLS;
      const row = Math.floor(idx / COLS);
      const staggerDelay = col * 0.05 + row * 0.04;
      arrivalTl.to(
        proxy,
        {
          p: 1,
          duration: 0.72,
          ease: 'expo.out',
          onUpdate: () => {
            panelProgress[idx] = proxy.p;
          },
        },
        staggerDelay
      );
    });
  }

  const isDesktopWall = () => (window.innerWidth || 1280) >= 768;

  if (sectionEl && !IS_SCREENSHOT_MODE && !prefersReducedMotion() && isDesktopWall()) {
    arrivalSt = ScrollTrigger.create({
      trigger: sectionEl,
      start: 'top 78%',
      once: true,
      onEnter: () => triggerArrivalFromRight(),
    });
  }

  function clampYaw(val) {
    return Math.max(-22, Math.min(22, val));
  }

  prevBtn?.addEventListener('click', () => {
    targetYaw = clampYaw(targetYaw + 11);
    if (prefersReducedMotion() || IS_SCREENSHOT_MODE) {
      currentYaw = targetYaw;
      renderConcaveWall(currentYaw);
    }
  });

  nextBtn?.addEventListener('click', () => {
    targetYaw = clampYaw(targetYaw - 11);
    if (prefersReducedMotion() || IS_SCREENSHOT_MODE) {
      currentYaw = targetYaw;
      renderConcaveWall(currentYaw);
    }
  });

  countBadgeEl?.addEventListener('click', () => {
    targetYaw = 0;
    if (prefersReducedMotion() || IS_SCREENSHOT_MODE) {
      currentYaw = 0;
      renderConcaveWall(0);
    }
  });

  // Explicit horizontal drag only (zero hover mouse-deflection)
  function onPointerDown(e) {
    if (e.target instanceof Element && e.target.closest('button')) return;
    isDragging = true;
    dragMoved = 0;
    dragStartX = e.clientX;
    dragStartYaw = targetYaw;
    stageEl.classList.add('is-dragging');
    stageEl.setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    dragMoved = Math.max(dragMoved, Math.abs(dx));
    targetYaw = clampYaw(dragStartYaw + dx * 0.06);
  }

  function onPointerUp(e) {
    if (!isDragging) return;
    isDragging = false;
    stageEl.classList.remove('is-dragging');
    stageEl.releasePointerCapture?.(e.pointerId);
  }

  stageEl.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerUp, { passive: true });

  function onTick() {
    if (!isDesktopWall() || Math.abs(targetYaw - currentYaw) < 0.01) return;
    currentYaw += (targetYaw - currentYaw) * 0.12;
    renderConcaveWall(currentYaw);
  }

  if (!IS_SCREENSHOT_MODE && !prefersReducedMotion() && isDesktopWall()) {
    gsap.ticker.add(onTick);
  }

  const onResize = () => {
    updateMetrics();
    renderConcaveWall(currentYaw);
  };
  window.addEventListener('resize', onResize, { passive: true });

  updateMetrics();
  renderConcaveWall(0);

  if (topBtn) {
    topBtn.addEventListener('click', () => {
      onScrollToTop?.();
    });
  }

  return {
    getSectionElement: () => sectionEl,
    destroy() {
      gsap.ticker.remove(onTick);
      arrivalTl?.kill();
      arrivalSt?.kill();
      stageEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onResize);
    },
  };
}
