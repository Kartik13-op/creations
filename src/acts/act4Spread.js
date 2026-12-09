/**
 * Core Stack (#act-4): Sticky Left Manifest + Floating Architectural SVG Constellation on Right
 */

import gsap from 'gsap';
import {
  CORE_STACK_SKILLS,
  ACT4_SET_TOTAL_FORMATTED,
} from '../data/catalog.js';
import { IS_SCREENSHOT_MODE, prefersReducedMotion } from '../state/store.js';

function getSkillSvg(iconId) {
  if (iconId === 'python-ursina') {
    // 3D isometric Ursina wireframe cube + Python dual-loop geometry
    return `
      <svg class="spread-svg-icon" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="48,14 78,31 78,65 48,82 18,65 18,31" stroke="#0B0D12" stroke-width="2" stroke-linejoin="round" fill="rgba(37,99,235,0.06)"/>
        <polyline points="18,31 48,48 78,31" stroke="#0B0D12" stroke-width="2" stroke-linejoin="round"/>
        <line x1="48" y1="48" x2="48" y2="82" stroke="#0B0D12" stroke-width="2"/>
        <circle cx="48" cy="48" r="9" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="2"/>
        <circle cx="48" cy="14" r="3" fill="#0B0D12"/>
        <circle cx="78" cy="65" r="3" fill="#2563EB"/>
        <circle cx="18" cy="65" r="3" fill="#0B0D12"/>
      </svg>
    `;
  }
  if (iconId === 'pytorch') {
    // PyTorch tensor lattice + orbital gradient arc
    return `
      <svg class="spread-svg-icon" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="48" cy="52" r="24" stroke="#0B0D12" stroke-width="2" stroke-dasharray="116 34" stroke-linecap="round"/>
        <circle cx="63" cy="29" r="5" fill="#EA580C"/>
        <line x1="36" y1="52" x2="60" y2="52" stroke="#2563EB" stroke-width="2"/>
        <line x1="48" y1="40" x2="48" y2="64" stroke="#2563EB" stroke-width="2"/>
        <circle cx="48" cy="52" r="5" fill="#2563EB"/>
        <circle cx="36" cy="52" r="3.5" fill="#FFFFFF" stroke="#0B0D12" stroke-width="2"/>
        <circle cx="60" cy="52" r="3.5" fill="#FFFFFF" stroke="#0B0D12" stroke-width="2"/>
        <circle cx="48" cy="40" r="3.5" fill="#FFFFFF" stroke="#0B0D12" stroke-width="2"/>
        <circle cx="48" cy="64" r="3.5" fill="#FFFFFF" stroke="#0B0D12" stroke-width="2"/>
      </svg>
    `;
  }
  if (iconId === 'html-css') {
    // Layered responsive DOM & clean layout frame brackets
    return `
      <svg class="spread-svg-icon" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="16" y="22" width="48" height="36" rx="4" stroke="#0B0D12" stroke-width="2" fill="rgba(255,255,255,0.9)"/>
        <rect x="32" y="38" width="48" height="36" rx="4" stroke="#2563EB" stroke-width="2" fill="rgba(239,246,255,0.88)"/>
        <polyline points="48,51 42,56 48,61" stroke="#0B0D12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="64,51 70,56 64,61" stroke="#0B0D12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="58" y1="49" x2="54" y2="63" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  }
  // ai-automations: connected automation pipeline nodes
  return `
    <svg class="spread-svg-icon" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22 48 C34 22, 62 22, 74 48 C62 74, 34 74, 22 48 Z" stroke="#0B0D12" stroke-width="2" fill="rgba(37,99,235,0.05)"/>
      <path d="M32 48 C40 34, 56 34, 64 48" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
      <circle cx="22" cy="48" r="6" fill="#FFFFFF" stroke="#0B0D12" stroke-width="2"/>
      <circle cx="74" cy="48" r="6" fill="#2563EB" stroke="#0B0D12" stroke-width="2"/>
      <circle cx="48" cy="28" r="4.5" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
      <circle cx="48" cy="68" r="4.5" fill="#FFFFFF" stroke="#0B0D12" stroke-width="2"/>
    </svg>
  `;
}

export function initAct4Spread({ createOdometer, onNavigateToSection } = {}) {
  const sectionEl = document.getElementById('act-4');
  const listEl = document.getElementById('spread-manifest-list');
  const galleryEl = document.getElementById('spread-gallery-mount');
  const totalEl = document.getElementById('spread-total-odometer');
  const exploreBtn = document.getElementById('spread-add-set-btn');

  const rowEls = [];
  const orbEls = [];

  const totalOdometer =
    totalEl && createOdometer ? createOdometer(totalEl, ACT4_SET_TOTAL_FORMATTED) : null;

  function setHighlightedIndex(idx) {
    rowEls.forEach((r, i) => r.classList.toggle('is-highlighted', i === idx));
    orbEls.forEach((o, i) => o.classList.toggle('is-highlighted', i === idx));

    if (totalOdometer) {
      totalOdometer.setValue(
        idx >= 0 && CORE_STACK_SKILLS[idx]
          ? CORE_STACK_SKILLS[idx].tag
          : ACT4_SET_TOTAL_FORMATTED,
        true
      );
    }
  }

  CORE_STACK_SKILLS.forEach((item, idx) => {
    const li = document.createElement('li');
    li.className = 'act-spread__row';
    li.id = `spread-manifest-${item.id}`;
    li.setAttribute('role', 'button');
    li.setAttribute('tabindex', '0');
    li.innerHTML = `
      <span class="act-spread__row-marker">${item.marker}</span>
      <span class="act-spread__row-name">${item.shortName}</span>
      <span class="act-spread__row-price">${item.tag}</span>
    `;

    li.addEventListener('pointerenter', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      setHighlightedIndex(idx);
    });
    li.addEventListener('pointerleave', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      setHighlightedIndex(-1);
    });
    li.addEventListener('click', () => onNavigateToSection?.(item.targetSection));
    li.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onNavigateToSection?.(item.targetSection);
      }
    });
    listEl?.appendChild(li);
    rowEls.push(li);

    const orb = document.createElement('button');
    orb.type = 'button';
    orb.className = `spread-svg-orb spread-svg-orb--${idx}`;
    orb.id = `spread-card-${item.id}`;
    orb.setAttribute('aria-label', `${item.shortName} — jump to related work`);
    orb.innerHTML = `
      <div class="spread-svg-orb__medallion">
        ${getSkillSvg(item.iconId)}
      </div>
      <div class="spread-svg-orb__label">
        <span class="spread-svg-orb__title">${item.shortName}</span>
        <span class="spread-svg-orb__desc">${item.summary}</span>
      </div>
    `;

    orb.addEventListener('pointerenter', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      setHighlightedIndex(idx);
    });
    orb.addEventListener('pointerleave', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      setHighlightedIndex(-1);
    });
    orb.addEventListener('click', () => onNavigateToSection?.(item.targetSection));

    galleryEl?.appendChild(orb);
    orbEls.push(orb);
  });

  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      onNavigateToSection?.('#act-5');
    });
  }

  const mm = gsap.matchMedia();
  if (!IS_SCREENSHOT_MODE && !prefersReducedMotion()) {
    mm.add('(min-width: 1024px)', () => {
      orbEls.forEach((orb, idx) => {
        const yTravel = CORE_STACK_SKILLS[idx].parallaxY;
        gsap.fromTo(
          orb,
          { y: -yTravel },
          {
            y: yTravel,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        );
      });
    });
  }

  return {
    getSectionElement: () => sectionEl,
    destroy() {
      mm.revert();
    },
  };
}
