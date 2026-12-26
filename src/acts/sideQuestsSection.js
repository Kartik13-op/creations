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
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="AirMouse hand gesture cursor and actions illustration">
          <!-- Subtle crosshair & gesture tracking arc on open canvas -->
          <path d="M 48 158 Q 108 58 198 68" fill="none" stroke="rgba(29,78,216,0.34)" stroke-width="1.6" stroke-dasharray="4 6" stroke-linecap="round" />
          <circle cx="48" cy="158" r="4" fill="#93C5FD" />
          <circle cx="110" cy="90" r="3.5" fill="rgba(29,78,216,0.3)" />

          <!-- Minimal open hand-pinch gesture ring -->
          <g transform="translate(86, 126)" fill="none" stroke="#0B0D12" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 0 18 L 0 4 C 0 0 6 0 6 4 L 6 14" />
            <path d="M 6 12 L 6 0 C 6 -4 12 -4 12 0 L 12 14" />
            <path d="M 12 13 L 12 4 C 12 0 18 0 18 4 L 18 18" />
            <path d="M 18 18 C 18 28 11 32 4 32 C -4 32 -9 26 -10 18 L -11 12 C -12 8 -6 7 -5 11 L 0 18" />
            <circle cx="9" cy="-4" r="10" stroke="rgba(244,166,197,0.72)" stroke-width="1.2" stroke-dasharray="2 3" />
          </g>

          <!-- Target reticle + floating pointer -->
          <circle cx="198" cy="68" r="24" fill="none" stroke="#1D4ED8" stroke-width="1.3" />
          <circle cx="198" cy="68" r="12" fill="none" stroke="rgba(29,78,216,0.32)" stroke-width="1" stroke-dasharray="3 3" />
          <line x1="198" y1="36" x2="198" y2="44" stroke="rgba(11,13,18,0.28)" stroke-width="1" />
          <line x1="224" y1="68" x2="232" y2="68" stroke="rgba(11,13,18,0.28)" stroke-width="1" />
          <path d="M 193 60 L 193 86 L 199.5 80 L 204.5 89.5 L 208.5 87.5 L 203.5 78 L 211.5 78 Z"
            fill="#0B0D12" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round" />
        </svg>
      `;

    case 'live-wallpaper':
      return `
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="Live Wallpaper lightweight frameless horizon display">
          <defs>
            <linearGradient id="sqWallSky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#F6D6E3" />
              <stop offset="56%" stop-color="#D7E6F9" />
              <stop offset="100%" stop-color="#BFD7F6" />
            </linearGradient>
          </defs>
          <!-- Frameless floating monitor outline -->
          <rect x="34" y="34" width="212" height="126" fill="url(#sqWallSky)" stroke="#0B0D12" stroke-width="1.5" />
          <path d="M 34 128 Q 92 106 154 122 T 246 114 L 246 160 L 34 160 Z" fill="rgba(255,255,255,0.56)" />
          <circle cx="192" cy="72" r="13" fill="rgba(255,255,255,0.88)" />
          <circle cx="192" cy="72" r="24" fill="none" stroke="rgba(255,255,255,0.56)" stroke-width="1" />
          <circle cx="192" cy="72" r="35" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1" stroke-dasharray="3 4" />
          <!-- Minimal stand -->
          <line x1="140" y1="160" x2="140" y2="178" stroke="#0B0D12" stroke-width="1.5" />
          <line x1="112" y1="178" x2="168" y2="178" stroke="#0B0D12" stroke-width="1.8" />
        </svg>
      `;

    case 'pyportui':
      return `
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="PyPortUI HTML CSS frontend bridged to local Python pipelines">
          <!-- Bottom Python backend rails (transparent interior) -->
          <rect x="44" y="138" width="192" height="40" fill="none" stroke="rgba(11,13,18,0.32)" stroke-width="1.2" />
          <line x1="60" y1="154" x2="146" y2="154" stroke="#0B0D12" stroke-width="1.8" />
          <line x1="60" y1="165" x2="118" y2="165" stroke="rgba(11,13,18,0.28)" stroke-width="1.8" />
          <rect x="184" y="149" width="38" height="18" fill="none" stroke="#1D4ED8" stroke-width="1.1" />
          <text x="203" y="161" text-anchor="middle" class="sq-svg__tag">.py</text>

          <!-- Bridge connectors -->
          <line x1="94" y1="108" x2="94" y2="138" stroke="#1D4ED8" stroke-width="1.2" stroke-dasharray="3 3" />
          <line x1="186" y1="108" x2="186" y2="138" stroke="#1D4ED8" stroke-width="1.2" stroke-dasharray="3 3" />
          <circle cx="94" cy="123" r="3" fill="#1D4ED8" />
          <circle cx="186" cy="123" r="3" fill="#1D4ED8" />

          <!-- Floating HTML/CSS desktop UI sheet -->
          <rect x="34" y="34" width="212" height="74" fill="none" stroke="#0B0D12" stroke-width="1.4" />
          <line x1="34" y1="52" x2="246" y2="52" stroke="rgba(11,13,18,0.16)" stroke-width="1" />
          <circle cx="48" cy="43" r="2.6" fill="#F4A6C5" />
          <circle cx="58" cy="43" r="2.6" fill="#FCD34D" />
          <circle cx="68" cy="43" r="2.6" fill="#93C5FD" />
          <rect x="48" y="64" width="66" height="32" fill="rgba(147,197,253,0.16)" stroke="rgba(11,13,18,0.18)" stroke-width="1" />
          <line x1="128" y1="70" x2="226" y2="70" stroke="#0B0D12" stroke-width="1.8" />
          <line x1="128" y1="81" x2="196" y2="81" stroke="rgba(11,13,18,0.34)" stroke-width="1.6" />
          <rect x="128" y="90" width="44" height="8" fill="#1D4ED8" />
          <text x="232" y="46" text-anchor="end" class="sq-svg__meta">HTML + CSS</text>
        </svg>
      `;

    case 'make-my-repo':
      return `
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="Make My Repo AI agent skill illustration">
          <!-- Back aligned monograph sheets (transparent fill) -->
          <rect x="88" y="26" width="128" height="146" fill="none" stroke="rgba(11,13,18,0.16)" stroke-width="1" />
          <rect x="75" y="35" width="128" height="146" fill="none" stroke="rgba(11,13,18,0.26)" stroke-width="1.1" />
          <!-- Front README sheet -->
          <rect x="62" y="44" width="128" height="146" fill="#FFFFFF" fill-opacity="0.72" stroke="#0B0D12" stroke-width="1.4" />
          <rect x="78" y="60" width="42" height="7" fill="#0B0D12" />
          <line x1="78" y1="79" x2="174" y2="79" stroke="rgba(11,13,18,0.18)" stroke-width="1" />
          <line x1="78" y1="94" x2="166" y2="94" stroke="rgba(11,13,18,0.55)" stroke-width="1.8" />
          <line x1="78" y1="106" x2="150" y2="106" stroke="rgba(11,13,18,0.28)" stroke-width="1.8" />
          <line x1="78" y1="118" x2="158" y2="118" stroke="rgba(11,13,18,0.28)" stroke-width="1.8" />
          <!-- Check rail -->
          <rect x="78" y="135" width="96" height="24" fill="none" stroke="rgba(29,78,216,0.44)" stroke-width="1.1" />
          <path d="M 88 147 L 93 152 L 103 141" fill="none" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="square" />
          <line x1="112" y1="147" x2="162" y2="147" stroke="#1D4ED8" stroke-width="1.5" />
          <!-- Minimal AI agent spark mark -->
          <path d="M 224 52 L 227 61 L 236 64 L 227 67 L 224 76 L 221 67 L 212 64 L 221 61 Z" fill="#1D4ED8" />
          <text x="78" y="178" class="sq-svg__meta">SKILL.md</text>
        </svg>
      `;

    case 'pico':
    default:
      return `
        <svg viewBox="0 0 280 210" class="side-quest-row__svg" role="img" aria-label="Pico splitscreen browser game character avatars" shape-rendering="crispEdges">
          <!-- Open floating splitscreen 2x2 hairline divider -->
          <line x1="140" y1="18" x2="140" y2="192" stroke="rgba(11,13,18,0.14)" stroke-width="2" stroke-dasharray="4 4" />
          <line x1="20" y1="105" x2="260" y2="105" stroke="rgba(11,13,18,0.14)" stroke-width="2" stroke-dasharray="4 4" />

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
