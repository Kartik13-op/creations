/**
 * Side Quests Section (#section-side-quests)
 * Editorial hairline-ruled index of 5 independent open-source builds:
 * airmouse, live-wallpaper, pyportui, make-my-repo, and pico.
 * Features custom minimal inline SVGs per project and subtle dithered pixel corners
 * with plus-shaped pink, blue, and yellow pixel flowers.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SIDE_QUESTS_LIST } from '../data/catalog.js';
import { IS_SCREENSHOT_MODE, prefersReducedMotion } from '../state/store.js';

function getSideQuestSvg(id) {
  switch (id) {
    case 'airmouse':
      return `
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="AirMouse spatial pointer illustration">
          <rect width="280" height="210" fill="#F4F7FB" />
          <g stroke="rgba(11,13,18,0.06)" stroke-width="1">
            <line x1="0" y1="70" x2="280" y2="70" />
            <line x1="0" y1="140" x2="280" y2="140" />
            <line x1="93" y1="0" x2="93" y2="210" />
            <line x1="187" y1="0" x2="187" y2="210" />
          </g>
          <path d="M 52 152 Q 112 52 204 72" fill="none" stroke="rgba(29,78,216,0.38)" stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round" />
          <circle cx="52" cy="152" r="5" fill="#93C5FD" />
          <circle cx="116" cy="91" r="4" fill="rgba(29,78,216,0.35)" />
          <circle cx="204" cy="72" r="26" fill="rgba(255,255,255,0.78)" stroke="#1D4ED8" stroke-width="1.5" />
          <circle cx="204" cy="72" r="14" fill="none" stroke="rgba(29,78,216,0.28)" stroke-width="1" stroke-dasharray="3 3" />
          <path d="M 199 64 L 199 90 L 205.5 84 L 210.5 93.5 L 214.5 91.5 L 209.5 82 L 217.5 82 Z"
            fill="#0B0D12" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round" />
          <line x1="204" y1="40" x2="204" y2="48" stroke="rgba(11,13,18,0.28)" stroke-width="1" />
          <line x1="230" y1="72" x2="238" y2="72" stroke="rgba(11,13,18,0.28)" stroke-width="1" />
          <circle cx="204" cy="136" r="2.5" fill="rgba(11,13,18,0.18)" />
          <text x="20" y="190" class="sq-svg__meta">X: 204  Y: 072</text>
        </svg>
      `;

    case 'live-wallpaper':
      return `
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="Live Wallpaper lightweight horizon display illustration">
          <defs>
            <linearGradient id="sqWallSky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#F6D6E3" />
              <stop offset="58%" stop-color="#D7E6F9" />
              <stop offset="100%" stop-color="#C5DCF7" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill="#F4F5F7" />
          <rect x="38" y="34" width="204" height="126" fill="url(#sqWallSky)" stroke="#0B0D12" stroke-width="1.5" />
          <path d="M 38 128 Q 96 108 156 124 T 242 116 L 242 160 L 38 160 Z" fill="rgba(255,255,255,0.52)" />
          <circle cx="192" cy="72" r="14" fill="rgba(255,255,255,0.85)" />
          <circle cx="192" cy="72" r="26" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="1" />
          <circle cx="192" cy="72" r="38" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1" stroke-dasharray="3 4" />
          <line x1="116" y1="176" x2="164" y2="176" stroke="#0B0D12" stroke-width="1.8" />
          <line x1="140" y1="160" x2="140" y2="176" stroke="#0B0D12" stroke-width="1.5" />
          <text x="52" y="148" class="sq-svg__meta">LOW CPU · NO BLOAT</text>
        </svg>
      `;

    case 'pyportui':
      return `
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="PyPortUI HTML CSS frontend bridged to local Python pipelines">
          <rect width="280" height="210" fill="#F5F6FA" />
          <!-- Bottom Python backend rails -->
          <rect x="44" y="138" width="192" height="40" fill="#FFFFFF" stroke="rgba(11,13,18,0.22)" stroke-width="1.2" />
          <line x1="60" y1="154" x2="144" y2="154" stroke="#0B0D12" stroke-width="2" />
          <line x1="60" y1="165" x2="118" y2="165" stroke="rgba(11,13,18,0.3)" stroke-width="2" />
          <rect x="184" y="149" width="38" height="18" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1" />
          <text x="203" y="161" text-anchor="middle" class="sq-svg__tag">.py</text>
          <!-- Bridge connectors -->
          <line x1="94" y1="108" x2="94" y2="138" stroke="#1D4ED8" stroke-width="1.2" stroke-dasharray="3 3" />
          <line x1="186" y1="108" x2="186" y2="138" stroke="#1D4ED8" stroke-width="1.2" stroke-dasharray="3 3" />
          <circle cx="94" cy="123" r="3" fill="#1D4ED8" />
          <circle cx="186" cy="123" r="3" fill="#1D4ED8" />
          <!-- Floating HTML/CSS desktop UI sheet -->
          <rect x="34" y="34" width="212" height="74" fill="rgba(255,255,255,0.92)" stroke="#0B0D12" stroke-width="1.4" />
          <line x1="34" y1="52" x2="246" y2="52" stroke="rgba(11,13,18,0.12)" stroke-width="1" />
          <circle cx="48" cy="43" r="2.6" fill="#F4A6C5" />
          <circle cx="58" cy="43" r="2.6" fill="#FCD34D" />
          <circle cx="68" cy="43" r="2.6" fill="#93C5FD" />
          <rect x="48" y="64" width="66" height="32" fill="#F3F5FA" stroke="rgba(11,13,18,0.12)" stroke-width="1" />
          <line x1="128" y1="70" x2="226" y2="70" stroke="#0B0D12" stroke-width="2" />
          <line x1="128" y1="81" x2="196" y2="81" stroke="rgba(11,13,18,0.34)" stroke-width="1.6" />
          <rect x="128" y="90" width="44" height="8" fill="#1D4ED8" />
          <text x="232" y="46" text-anchor="end" class="sq-svg__meta">HTML + CSS</text>
        </svg>
      `;

    case 'make-my-repo':
      return `
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="Make My Repo documentation and repository polish illustration">
          <rect width="280" height="210" fill="#F6F6F4" />
          <!-- Back aligned monograph sheet -->
          <rect x="86" y="28" width="132" height="146" fill="#E8ECF2" stroke="rgba(11,13,18,0.16)" stroke-width="1" />
          <!-- Mid sheet -->
          <rect x="74" y="36" width="132" height="146" fill="#FFFFFF" stroke="rgba(11,13,18,0.22)" stroke-width="1.1" />
          <!-- Front README sheet -->
          <rect x="62" y="44" width="132" height="146" fill="#FFFFFF" stroke="#0B0D12" stroke-width="1.4" />
          <rect x="78" y="60" width="44" height="8" fill="#0B0D12" />
          <line x1="78" y1="80" x2="176" y2="80" stroke="rgba(11,13,18,0.18)" stroke-width="1" />
          <line x1="78" y1="94" x2="168" y2="94" stroke="rgba(11,13,18,0.55)" stroke-width="2" />
          <line x1="78" y1="106" x2="152" y2="106" stroke="rgba(11,13,18,0.28)" stroke-width="2" />
          <line x1="78" y1="118" x2="162" y2="118" stroke="rgba(11,13,18,0.28)" stroke-width="2" />
          <rect x="78" y="134" width="98" height="26" fill="#F2F6FC" stroke="rgba(29,78,216,0.28)" stroke-width="1" />
          <path d="M 88 147 L 93 152 L 103 141" fill="none" stroke="#1D4ED8" stroke-width="2" stroke-linecap="square" />
          <line x1="112" y1="147" x2="162" y2="147" stroke="#1D4ED8" stroke-width="1.6" />
          <text x="78" y="178" class="sq-svg__meta">README.md</text>
        </svg>
      `;

    case 'pico':
    default:
      return `
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="Pico splitscreen browser game character avatars" shape-rendering="crispEdges">
          <rect width="280" height="210" fill="#FAFAFA" />
          <!-- Splitscreen 2x2 hairline grid -->
          <line x1="140" y1="18" x2="140" y2="192" stroke="rgba(11,13,18,0.12)" stroke-width="2" stroke-dasharray="4 4" />
          <line x1="18" y1="105" x2="262" y2="105" stroke="rgba(11,13,18,0.12)" stroke-width="2" stroke-dasharray="4 4" />

          <!-- Avatar 1: Cobalt Blue (top-left) -->
          <g transform="translate(56, 36)">
            <rect x="4" y="4" width="38" height="36" fill="#3B82F6" />
            <rect x="0" y="10" width="46" height="24" fill="#3B82F6" />
            <rect x="10" y="0" width="26" height="4" fill="#60A5FA" />
            <rect x="10" y="40" width="8" height="8" fill="#1D4ED8" />
            <rect x="28" y="40" width="8" height="8" fill="#1D4ED8" />
            <rect x="12" y="16" width="5" height="9" fill="#0B0D12" />
            <rect x="29" y="16" width="5" height="9" fill="#0B0D12" />
            <rect x="13" y="17" width="2" height="2" fill="#FFFFFF" />
            <rect x="30" y="17" width="2" height="2" fill="#FFFFFF" />
          </g>

          <!-- Avatar 2: Soft Pink (top-right) -->
          <g transform="translate(178, 36)">
            <rect x="4" y="4" width="38" height="36" fill="#F48FB1" />
            <rect x="0" y="10" width="46" height="24" fill="#F48FB1" />
            <rect x="10" y="0" width="26" height="4" fill="#F8BBD0" />
            <rect x="10" y="40" width="8" height="8" fill="#EC407A" />
            <rect x="28" y="40" width="8" height="8" fill="#EC407A" />
            <rect x="12" y="16" width="5" height="9" fill="#0B0D12" />
            <rect x="29" y="16" width="5" height="9" fill="#0B0D12" />
            <rect x="13" y="17" width="2" height="2" fill="#FFFFFF" />
            <rect x="30" y="17" width="2" height="2" fill="#FFFFFF" />
          </g>

          <!-- Avatar 3: Butter Yellow (bottom-left) -->
          <g transform="translate(56, 126)">
            <rect x="4" y="4" width="38" height="36" fill="#FACC15" />
            <rect x="0" y="10" width="46" height="24" fill="#FACC15" />
            <rect x="10" y="0" width="26" height="4" fill="#FDE047" />
            <rect x="10" y="40" width="8" height="8" fill="#CA8A04" />
            <rect x="28" y="40" width="8" height="8" fill="#CA8A04" />
            <rect x="12" y="16" width="5" height="9" fill="#0B0D12" />
            <rect x="29" y="16" width="5" height="9" fill="#0B0D12" />
            <rect x="13" y="17" width="2" height="2" fill="#FFFFFF" />
            <rect x="30" y="17" width="2" height="2" fill="#FFFFFF" />
          </g>

          <!-- Avatar 4: Mint Green (bottom-right) -->
          <g transform="translate(178, 126)">
            <rect x="4" y="4" width="38" height="36" fill="#34D399" />
            <rect x="0" y="10" width="46" height="24" fill="#34D399" />
            <rect x="10" y="0" width="26" height="4" fill="#6EE7B7" />
            <rect x="10" y="40" width="8" height="8" fill="#059669" />
            <rect x="28" y="40" width="8" height="8" fill="#059669" />
            <rect x="12" y="16" width="5" height="9" fill="#0B0D12" />
            <rect x="29" y="16" width="5" height="9" fill="#0B0D12" />
            <rect x="13" y="17" width="2" height="2" fill="#FFFFFF" />
            <rect x="30" y="17" width="2" height="2" fill="#FFFFFF" />
          </g>
        </svg>
      `;
  }
}

function buildDitherCornerSvg(variant) {
  // Plus-shaped pixel flower helper: 4 outer petals + 1 center pixel (each 8x8 grid cell)
  const flower = (gx, gy, petal, center) => `
    <rect x="${gx}" y="${gy - 8}" width="8" height="8" fill="${petal}" />
    <rect x="${gx - 8}" y="${gy}" width="8" height="8" fill="${petal}" />
    <rect x="${gx + 8}" y="${gy}" width="8" height="8" fill="${petal}" />
    <rect x="${gx}" y="${gy + 8}" width="8" height="8" fill="${petal}" />
    <rect x="${gx}" y="${gy}" width="8" height="8" fill="${center}" />
  `;

  if (variant === 'top-right') {
    return `
      <svg class="sq-dither sq-dither--tr" viewBox="0 0 184 136" shape-rendering="crispEdges" aria-hidden="true">
        <!-- Broken dither grid pixels -->
        <rect x="176" y="0" width="8" height="8" fill="rgba(11,13,18,0.12)" />
        <rect x="160" y="0" width="8" height="8" fill="rgba(11,13,18,0.08)" />
        <rect x="144" y="0" width="8" height="8" fill="rgba(11,13,18,0.05)" />
        <rect x="128" y="0" width="8" height="8" fill="#BFDBFE" opacity="0.7" />
        <rect x="112" y="8" width="8" height="8" fill="rgba(11,13,18,0.06)" />
        <rect x="168" y="16" width="8" height="8" fill="rgba(11,13,18,0.09)" />
        <rect x="152" y="16" width="8" height="8" fill="#FBCFE8" opacity="0.72" />
        <rect x="136" y="24" width="8" height="8" fill="rgba(11,13,18,0.06)" />
        <rect x="176" y="32" width="8" height="8" fill="rgba(11,13,18,0.07)" />
        <rect x="168" y="48" width="8" height="8" fill="#FEF08A" opacity="0.85" />
        <rect x="176" y="64" width="8" height="8" fill="rgba(11,13,18,0.05)" />
        <rect x="152" y="56" width="8" height="8" fill="rgba(11,13,18,0.05)" />
        <rect x="120" y="40" width="8" height="8" fill="rgba(11,13,18,0.04)" />
        <rect x="88" y="16" width="8" height="8" fill="#FBCFE8" opacity="0.55" />
        <rect x="64" y="8" width="8" height="8" fill="rgba(11,13,18,0.04)" />
        <rect x="144" y="88" width="8" height="8" fill="#BFDBFE" opacity="0.55" />
        <rect x="168" y="104" width="8" height="8" fill="rgba(11,13,18,0.05)" />

        <!-- Plus-shaped pixel flowers (pink, blue, yellow) -->
        ${flower(128, 32, '#F4A6C5', '#FEF08A')}
        ${flower(160, 72, '#93C5FD', '#FFFFFF')}
        ${flower(88, 56, '#FCD34D', '#FFFFFF')}
      </svg>
    `;
  }

  return `
    <svg class="sq-dither sq-dither--bl" viewBox="0 0 184 128" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="0" y="120" width="8" height="8" fill="rgba(11,13,18,0.11)" />
      <rect x="16" y="120" width="8" height="8" fill="rgba(11,13,18,0.08)" />
      <rect x="32" y="120" width="8" height="8" fill="#FBCFE8" opacity="0.7" />
      <rect x="48" y="120" width="8" height="8" fill="rgba(11,13,18,0.05)" />
      <rect x="0" y="104" width="8" height="8" fill="#BFDBFE" opacity="0.7" />
      <rect x="16" y="96" width="8" height="8" fill="rgba(11,13,18,0.06)" />
      <rect x="40" y="104" width="8" height="8" fill="rgba(11,13,18,0.05)" />
      <rect x="72" y="112" width="8" height="8" fill="#FEF08A" opacity="0.82" />
      <rect x="88" y="120" width="8" height="8" fill="rgba(11,13,18,0.04)" />
      <rect x="8" y="64" width="8" height="8" fill="rgba(11,13,18,0.05)" />
      <rect x="24" y="48" width="8" height="8" fill="#FBCFE8" opacity="0.52" />
      <rect x="0" y="32" width="8" height="8" fill="rgba(11,13,18,0.04)" />
      <rect x="112" y="112" width="8" height="8" fill="rgba(11,13,18,0.04)" />

      <!-- Plus-shaped pixel flowers (yellow, pink, blue) -->
      ${flower(24, 80, '#FCD34D', '#FFFFFF')}
      ${flower(64, 96, '#F4A6C5', '#FFFFFF')}
      ${flower(104, 88, '#93C5FD', '#FEF08A')}
    </svg>
  `;
}

export function initSideQuestsSection() {
  const sectionEl = document.getElementById('section-side-quests');
  const mountEl = document.getElementById('side-quests-mount');
  if (!sectionEl || !mountEl) {
    return {
      getSectionElement: () => sectionEl,
      setDeterministic: () => {},
      destroy: () => {},
    };
  }

  const rowsHtml = SIDE_QUESTS_LIST.map((item) => {
    // If a project has its own Live Site, show ONLY the Live Site button (no separate GitHub button)
    const actionHtml = item.liveUrl
      ? `
        <a
          href="${item.liveUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="side-quest-row__link side-quest-row__link--live gs-pressable"
        >
          <span>Live Site</span>
          <span class="gs-outbound-arrow" aria-hidden="true">↗</span>
        </a>`
      : `
        <a
          href="${item.repoUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="side-quest-row__link gs-pressable"
        >
          <span>GitHub</span>
          <span class="gs-outbound-arrow" aria-hidden="true">↗</span>
        </a>`;

    return `
      <article class="side-quest-row" id="side-quest-${item.id}">
        <span class="side-quest-row__index">${item.index}</span>

        <div class="side-quest-row__media">
          ${getSideQuestSvg(item.id)}
        </div>

        <div class="side-quest-row__body">
          <span class="side-quest-row__discipline">${item.discipline}</span>
          <h3 class="side-quest-row__title">${item.title}</h3>
          <p class="side-quest-row__desc">${item.description}</p>
        </div>

        <div class="side-quest-row__actions">
          ${actionHtml}
        </div>
      </article>
    `;
  }).join('');

  Array.from(sectionEl.querySelectorAll('.sq-dither')).forEach((el) => el.remove());
  sectionEl.insertAdjacentHTML('afterbegin', `${buildDitherCornerSvg('top-right')}${buildDitherCornerSvg('bottom-left')}`);

  mountEl.innerHTML = `
    <header class="side-quests__header">
      <span class="side-quests__kicker">INDEPENDENT BUILDS · OPEN SOURCE</span>
      <div class="side-quests__header-row">
        <h2 class="side-quests__heading">Side Quests</h2>
        <p class="side-quests__intro">
          Focused utilities, desktop tooling, and browser games built alongside the main systems archive.
        </p>
      </div>
    </header>

    <div class="side-quests__list">
      ${rowsHtml}
    </div>
  `;

  const rowEls = Array.from(mountEl.querySelectorAll('.side-quest-row'));
  const triggers = [];

  if (!IS_SCREENSHOT_MODE && !prefersReducedMotion()) {
    rowEls.forEach((row) => {
      gsap.set(row, { opacity: 0, y: 22 });
      const tween = gsap.to(row, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: row,
          start: 'top 88%',
          once: true,
        },
      });
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });
  }

  return {
    getSectionElement: () => sectionEl,
    setDeterministic: () => {
      rowEls.forEach((row) => {
        gsap.set(row, { opacity: 1, y: 0 });
      });
    },
    destroy: () => {
      triggers.forEach((st) => st.kill());
    },
  };
}
