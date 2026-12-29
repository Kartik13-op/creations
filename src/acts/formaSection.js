/**
 * Forma Interactive Scroll-Driven SVG Showcase (#section-forma)
 * Open transparent canvas (zero background image, zero enclosing card box).
 * Scroll choreography:
 *   0.00 - 0.22 : Forma chat composer appears, cursor glides in and clicks input
 *   0.22 - 0.44 : "Explain Photosynthesis" types char-by-char, cursor clicks send -> bubble rises
 *   0.44 - 0.72 : Response & interactive Chloroplast SVG diagram animate in cleanly
 *   0.72 - 1.00 : Cursor drags the Sunlight slider 32% -> 100%, live bars & cycle respond
 * Manual pointer drag/click on slider, presets, and stage tabs works at any time.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FORMA_SHOWCASE } from '../data/catalog.js';
import { IS_SCREENSHOT_MODE, prefersReducedMotion } from '../state/store.js';

const SLIDER_X = 96;
const SLIDER_W = 416;
const SLIDER_Y = 499;
const BAR_X = 240;
const BAR_W = 448;

function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t) {
  const x = clamp(t);
  return 1 - (1 - x) * (1 - x) * (1 - x);
}

function easeInOutCubic(t) {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mapRange(p, start, end) {
  return clamp((p - start) / (end - start));
}

function computeRates(sunlightPct) {
  const s = clamp(sunlightPct / 100);
  if (s <= 0.005) {
    return { atp: 0, o2: 0, glucose: 0, status: 'Night · Dormant', statusColor: '#64748B' };
  }
  const curve = Math.pow(s, 0.72);
  const atp = Math.round(curve * 100);
  const o2 = Math.round(Math.min(100, curve * 99));
  const glucose = Math.round(Math.max(0, Math.pow(s, 0.8) * 96));
  if (sunlightPct < 45) {
    return { atp, o2, glucose, status: 'Light-limited', statusColor: '#B45309' };
  }
  if (sunlightPct < 82) {
    return { atp, o2, glucose, status: 'Active · Rising', statusColor: '#0D9488' };
  }
  return { atp, o2, glucose, status: 'Optimal · Full Sun', statusColor: '#15803D' };
}

function buildStageSvg() {
  return `
    <svg
      class="forma-canvas-svg"
      id="forma-canvas-svg"
      viewBox="0 0 820 676"
      role="img"
      aria-label="Scroll-driven Forma chat animation showing Explain Photosynthesis turning into an interactive chloroplast diagram"
    >
      <defs>
        <marker id="forma-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#C27834" />
        </marker>
        <marker id="forma-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0284C7" />
        </marker>
        <marker id="forma-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0D9488" />
        </marker>
        <marker id="forma-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#15803D" />
        </marker>
        <marker id="forma-arrow-coral" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#DC4A5B" />
        </marker>
        <marker id="forma-arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="rgba(11,13,18,0.42)" />
        </marker>
        <filter id="forma-cursor-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="rgba(11,13,18,0.22)" />
        </filter>
      </defs>

      <!-- 1. User Prompt Bubble (right-aligned, appears on send) -->
      <g id="forma-user-bubble" opacity="0">
        <rect x="572" y="8" width="236" height="36" rx="18" fill="#F2F4F7" stroke="rgba(11,13,18,0.14)" stroke-width="1" />
        <text x="690" y="31" text-anchor="middle" class="forma-svg__bubble-text">Explain Photosynthesis</text>
      </g>

      <!-- 2. Response Header & Balanced Equation -->
      <g id="forma-resp-header" opacity="0">
        <text x="16" y="64" class="forma-svg__micro">PLANT BIOLOGY</text>
        <text x="16" y="96" class="forma-svg__headline">How Photosynthesis Works</text>
        <text x="16" y="118" class="forma-svg__sub">
          Plants capture sunlight to convert water and carbon dioxide into glucose while releasing oxygen.
        </text>
      </g>

      <g id="forma-resp-equation" opacity="0">
        <line x1="16" y1="132" x2="804" y2="132" stroke="rgba(11,13,18,0.1)" stroke-width="1" />
        <text x="410" y="156" text-anchor="middle" class="forma-svg__equation">
          6CO&#x2082; + 6H&#x2082;O + light energy &#x27F6; C&#x2086;H&#x2081;&#x2082;O&#x2086; + 6O&#x2082;
        </text>
        <line x1="16" y1="168" x2="804" y2="168" stroke="rgba(11,13,18,0.1)" stroke-width="1" />
      </g>

      <!-- 3. Inside the Chloroplast Header + Clickable Stage Tabs -->
      <g id="forma-diagram-head" opacity="0">
        <text x="16" y="196" class="forma-svg__section-title">Inside the Chloroplast</text>
        <text id="forma-status-label" x="804" y="196" text-anchor="end" class="forma-svg__status">Light-limited</text>

        <g class="forma-svg__tab is-active" data-chloroplast-view="overview" role="button" tabindex="0" aria-label="Full Overview">
          <rect x="16" y="208" width="96" height="24" rx="12" class="forma-svg__tab-bg" />
          <text x="64" y="224" text-anchor="middle" class="forma-svg__tab-text">Full Overview</text>
        </g>
        <g class="forma-svg__tab" data-chloroplast-view="light" role="button" tabindex="0" aria-label="1. Light Reactions">
          <rect x="120" y="208" width="114" height="24" rx="12" class="forma-svg__tab-bg" />
          <text x="177" y="224" text-anchor="middle" class="forma-svg__tab-text">1. Light Reactions</text>
        </g>
        <g class="forma-svg__tab" data-chloroplast-view="calvin" role="button" tabindex="0" aria-label="2. Calvin Cycle">
          <rect x="242" y="208" width="102" height="24" rx="12" class="forma-svg__tab-bg" />
          <text x="293" y="224" text-anchor="middle" class="forma-svg__tab-text">2. Calvin Cycle</text>
        </g>
      </g>

      <!-- 4. Chloroplast Vector Diagram (free on transparent canvas) -->
      <g id="forma-chloroplast" opacity="0">
        <!-- Double Membrane -->
        <rect
          id="forma-membrane-outer"
          x="96" y="260" width="628" height="190" rx="95"
          fill="rgba(16,185,129,0.035)"
          stroke="#15803D"
          stroke-width="1.8"
        />
        <rect
          id="forma-membrane-inner"
          x="106" y="270" width="608" height="170" rx="85"
          fill="none"
          stroke="#10B981"
          stroke-width="1"
          stroke-dasharray="5 5"
          opacity="0.72"
        />
        <text x="410" y="287" text-anchor="middle" class="forma-svg__stroma-label">
          CHLOROPLAST &#x00B7; STROMA (FLUID INTERIOR)
        </text>

        <!-- Sunlight Rays (clear below stage tabs) -->
        <g id="forma-sun-rays">
          <text x="176" y="252" text-anchor="end" class="forma-svg__amber-label">Sunlight</text>
          <line x1="196" y1="240" x2="226" y2="290" stroke="#C27834" stroke-width="1.6" stroke-dasharray="4 4" marker-end="url(#forma-arrow-amber)" />
          <line x1="226" y1="240" x2="256" y2="290" stroke="#C27834" stroke-width="1.6" stroke-dasharray="4 4" marker-end="url(#forma-arrow-amber)" />
          <line x1="256" y1="240" x2="286" y2="290" stroke="#C27834" stroke-width="1.6" stroke-dasharray="4 4" marker-end="url(#forma-arrow-amber)" />
        </g>

        <!-- Group 1: Light Reactions -->
        <g id="forma-stage-light">
          <!-- H2O input -->
          <text x="56" y="340" text-anchor="middle" class="forma-svg__blue-label">H&#x2082;O</text>
          <text x="56" y="355" text-anchor="middle" class="forma-svg__tiny">from roots</text>
          <line x1="78" y1="348" x2="174" y2="348" stroke="#0284C7" stroke-width="1.8" marker-end="url(#forma-arrow-blue)" />

          <!-- Thylakoid Stack -->
          <rect x="180" y="294" width="144" height="28" rx="14" fill="rgba(21,128,61,0.08)" stroke="#15803D" stroke-width="1.2" />
          <text x="252" y="312" text-anchor="middle" class="forma-svg__node-text">Chlorophyll</text>

          <rect x="180" y="328" width="144" height="28" rx="14" fill="rgba(21,128,61,0.08)" stroke="#15803D" stroke-width="1.2" />
          <text x="252" y="346" text-anchor="middle" class="forma-svg__node-text">Photosystem II</text>

          <rect x="180" y="362" width="144" height="28" rx="14" fill="rgba(21,128,61,0.08)" stroke="#15803D" stroke-width="1.2" />
          <text x="252" y="380" text-anchor="middle" class="forma-svg__node-text">Electron Chain</text>

          <rect x="180" y="396" width="144" height="28" rx="14" fill="rgba(21,128,61,0.08)" stroke="#15803D" stroke-width="1.2" />
          <text x="252" y="414" text-anchor="middle" class="forma-svg__node-text">ATP Synthase</text>

          <!-- O2 released (clean elbow arrow clear of label) -->
          <path d="M 180 410 L 160 410 L 160 472" fill="none" stroke="#0284C7" stroke-width="1.6" marker-end="url(#forma-arrow-blue)" />
          <circle id="forma-o2-b1" cx="148" cy="458" r="3" fill="rgba(2,132,199,0.22)" stroke="#0284C7" stroke-width="1" />
          <circle id="forma-o2-b2" cx="172" cy="466" r="2.2" fill="rgba(2,132,199,0.22)" stroke="#0284C7" stroke-width="1" />
          <text x="178" y="476" class="forma-svg__blue-label-sm">O&#x2082; <tspan class="forma-svg__tiny">released to air</tspan></text>

          <text x="252" y="439" text-anchor="middle" class="forma-svg__stage-cap">1. Light Reactions</text>
        </g>

        <!-- Energy Carriers Bridge -->
        <g id="forma-stage-carriers">
          <path d="M 328 320 Q 406 300 480 322" fill="none" stroke="#C27834" stroke-width="1.5" marker-end="url(#forma-arrow-amber)" />
          <rect x="378" y="300" width="52" height="20" rx="10" fill="#FFFFFF" stroke="#C27834" stroke-width="1.2" />
          <text x="404" y="314" text-anchor="middle" class="forma-svg__amber-pill">ATP</text>

          <path d="M 328 356 Q 406 340 480 356" fill="none" stroke="#0D9488" stroke-width="1.5" marker-end="url(#forma-arrow-teal)" />
          <rect x="370" y="338" width="68" height="20" rx="10" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.2" />
          <text x="404" y="352" text-anchor="middle" class="forma-svg__teal-pill">NADPH</text>

          <path d="M 476 392 Q 404 416 332 394" fill="none" stroke="rgba(11,13,18,0.34)" stroke-width="1.1" stroke-dasharray="4 4" marker-end="url(#forma-arrow-muted)" />
          <text x="404" y="422" text-anchor="middle" class="forma-svg__tiny">ADP + P&#x1D62; &#x00B7; NADP&#x207A; recycled</text>
        </g>

        <!-- Group 2: Calvin Cycle -->
        <g id="forma-stage-calvin">
          <!-- CO2 input -->
          <line x1="556" y1="226" x2="556" y2="288" stroke="#DC4A5B" stroke-width="1.8" marker-end="url(#forma-arrow-coral)" />
          <text x="568" y="242" class="forma-svg__coral-label">CO&#x2082; <tspan class="forma-svg__tiny">via stomata</tspan></text>

          <!-- Dashed outer guide ring -->
          <circle cx="556" cy="356" r="64" fill="none" stroke="rgba(11,13,18,0.12)" stroke-width="1" stroke-dasharray="3 4" />

          <!-- Rotating 3-arc Calvin ring -->
          <g id="forma-calvin-ring" transform="rotate(0 556 356)">
            <path d="M 556 300 A 56 56 0 0 1 604 384" fill="none" stroke="#15803D" stroke-width="2" marker-end="url(#forma-arrow-green)" />
            <path d="M 594 398 A 56 56 0 0 1 508 384" fill="none" stroke="#15803D" stroke-width="2" marker-end="url(#forma-arrow-green)" />
            <path d="M 504 370 A 56 56 0 0 1 542 302" fill="none" stroke="#15803D" stroke-width="2" marker-end="url(#forma-arrow-green)" />
          </g>

          <text x="556" y="348" text-anchor="middle" class="forma-svg__cycle-title">Calvin Cycle</text>
          <text x="556" y="365" text-anchor="middle" class="forma-svg__tiny">Fix &#x2192; Reduce</text>
          <text x="556" y="378" text-anchor="middle" class="forma-svg__tiny">&#x2192; Regenerate</text>

          <!-- Glucose output -->
          <line x1="622" y1="356" x2="736" y2="356" stroke="#15803D" stroke-width="1.8" marker-end="url(#forma-arrow-green)" />
          <text x="746" y="352" class="forma-svg__green-label">Glucose</text>
          <text x="746" y="368" class="forma-svg__tiny">C&#x2086;H&#x2081;&#x2082;O&#x2086;</text>

          <text x="556" y="438" text-anchor="middle" class="forma-svg__stage-cap">2. Light-Independent</text>
        </g>
      </g>

      <!-- 5. Interactive Sunlight Slider & Live Output Bars -->
      <g id="forma-controls" opacity="0">
        <text x="16" y="503" class="forma-svg__ctrl-label">Sunlight</text>

        <!-- Slider Track (interactive drag hit target) -->
        <line x1="${SLIDER_X}" y1="${SLIDER_Y}" x2="${SLIDER_X + SLIDER_W}" y2="${SLIDER_Y}" stroke="rgba(11,13,18,0.14)" stroke-width="3" stroke-linecap="round" />
        <line id="forma-slider-fill" x1="${SLIDER_X}" y1="${SLIDER_Y}" x2="${SLIDER_X + SLIDER_W * 0.32}" y2="${SLIDER_Y}" stroke="#0B0D12" stroke-width="3" stroke-linecap="round" />
        <circle id="forma-slider-thumb" cx="${SLIDER_X + SLIDER_W * 0.32}" cy="${SLIDER_Y}" r="7.5" fill="#FFFFFF" stroke="#0B0D12" stroke-width="2" />
        <rect
          id="forma-slider-hit"
          x="${SLIDER_X - 10}" y="${SLIDER_Y - 16}" width="${SLIDER_W + 20}" height="32"
          fill="transparent"
          style="cursor: ew-resize"
          aria-label="Drag sunlight slider"
        />

        <text id="forma-sun-pct" x="530" y="503" class="forma-svg__pct">32%</text>

        <!-- Clickable Preset Buttons -->
        <g class="forma-svg__preset" data-sun-preset="0" role="button" tabindex="0" aria-label="Night 0%">
          <rect x="576" y="487" width="66" height="24" rx="12" class="forma-svg__preset-bg" />
          <text x="609" y="503" text-anchor="middle" class="forma-svg__preset-text">Night 0%</text>
        </g>
        <g class="forma-svg__preset is-active" data-sun-preset="32" role="button" tabindex="0" aria-label="Shade 32%">
          <rect x="648" y="487" width="72" height="24" rx="12" class="forma-svg__preset-bg" />
          <text x="684" y="503" text-anchor="middle" class="forma-svg__preset-text">Shade 32%</text>
        </g>
        <g class="forma-svg__preset" data-sun-preset="100" role="button" tabindex="0" aria-label="Full Sun 100%">
          <rect x="726" y="487" width="78" height="24" rx="12" class="forma-svg__preset-bg" />
          <text x="765" y="503" text-anchor="middle" class="forma-svg__preset-text">Full 100%</text>
        </g>

        <!-- Three Output Bars -->
        <text x="16" y="534" class="forma-svg__bar-label">ATP &amp; NADPH rate</text>
        <rect x="${BAR_X}" y="527" width="${BAR_W}" height="6" rx="3" fill="rgba(11,13,18,0.08)" />
        <rect id="forma-bar-atp" x="${BAR_X}" y="527" width="190" height="6" rx="3" fill="#D97706" />
        <text id="forma-val-atp" x="728" y="534" text-anchor="end" class="forma-svg__bar-val">44%</text>

        <text x="16" y="554" class="forma-svg__bar-label">O&#x2082; released</text>
        <rect x="${BAR_X}" y="547" width="${BAR_W}" height="6" rx="3" fill="rgba(11,13,18,0.08)" />
        <rect id="forma-bar-o2" x="${BAR_X}" y="547" width="186" height="6" rx="3" fill="#0284C7" />
        <text id="forma-val-o2" x="728" y="554" text-anchor="end" class="forma-svg__bar-val">43%</text>

        <text x="16" y="574" class="forma-svg__bar-label">Glucose output</text>
        <rect x="${BAR_X}" y="567" width="${BAR_W}" height="6" rx="3" fill="rgba(11,13,18,0.08)" />
        <rect id="forma-bar-glu" x="${BAR_X}" y="567" width="170" height="6" rx="3" fill="#15803D" />
        <text id="forma-val-glu" x="728" y="574" text-anchor="end" class="forma-svg__bar-val">39%</text>
      </g>

      <!-- 6. Forma Chat Composer Bar (mirrors screenshot bottom composer, light open style) -->
      <g id="forma-composer" opacity="0">
        <rect
          id="forma-composer-box"
          x="16" y="600" width="788" height="68" rx="14"
          fill="rgba(255,255,255,0.92)"
          stroke="rgba(11,13,18,0.16)"
          stroke-width="1.2"
        />
        <text id="forma-composer-placeholder" x="34" y="628" class="forma-svg__placeholder">
          Ask Forma to explain, compare, chart, or research anything...
        </text>
        <text id="forma-composer-typed" x="34" y="628" class="forma-svg__typed"></text>
        <rect id="forma-caret" x="34" y="614" width="1.8" height="17" fill="#1D4ED8" opacity="0" />

        <!-- Bottom minimal composer toolbar -->
        <g transform="translate(34, 646)">
          <rect x="0" y="0" width="56" height="16" rx="8" fill="none" stroke="rgba(11,13,18,0.14)" stroke-width="1" />
          <text x="28" y="11" text-anchor="middle" class="forma-svg__tool-text">Image</text>

          <rect x="64" y="0" width="84" height="16" rx="8" fill="none" stroke="rgba(11,13,18,0.14)" stroke-width="1" />
          <text x="106" y="11" text-anchor="middle" class="forma-svg__tool-text">Web research</text>

          <text x="162" y="11" class="forma-svg__model-text">gemini-4-helium &#x2304;</text>
        </g>

        <!-- Circular Send Button -->
        <g id="forma-send-btn">
          <circle id="forma-send-circle" cx="772" cy="634" r="18" fill="rgba(11,13,18,0.1)" />
          <path d="M 772 641 L 772 627 M 766.5 632.5 L 772 627 L 777.5 632.5"
            fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" id="forma-send-arrow" />
        </g>
      </g>

      <!-- 7. Click Ripple & Animated Pointer Cursor -->
      <circle id="forma-click-ring" cx="210" cy="624" r="6" fill="none" stroke="#1D4ED8" stroke-width="1.8" opacity="0" pointer-events="none" />
      <g id="forma-cursor" opacity="0" pointer-events="none" filter="url(#forma-cursor-shadow)">
        <path
          d="M 0 0 L 0 21 L 5.6 16.2 L 9.8 24.4 L 13 22.8 L 8.9 14.8 L 15.6 14.8 Z"
          fill="#0B0D12"
          stroke="#FFFFFF"
          stroke-width="1.4"
          stroke-linejoin="round"
        />
      </g>
    </svg>
  `;
}

export function initFormaSection({ onNavigateToSection } = {}) {
  const sectionEl = document.getElementById('section-forma');
  if (!sectionEl) {
    return {
      getSectionElement: () => null,
      setDeterministic: () => {},
      destroy: () => {},
    };
  }

  const stepsHtml = FORMA_SHOWCASE.steps
    .map(
      (step, i) => `
      <div class="forma-step-copy${i === 0 ? ' is-active' : ''}" data-forma-step="${i}">
        <h3 class="forma-step__title">${step.title}</h3>
        <p class="forma-step__body">${step.body}</p>
        <div class="forma-step__note">
          <span class="forma-step__note-label">${step.noteLabel}</span>
          <p class="forma-step__note-text">${step.noteText}</p>
        </div>
      </div>`
    )
    .join('');

  const navDotsHtml = FORMA_SHOWCASE.steps
    .map(
      (step, i) => `
      <button
        type="button"
        class="forma-step-nav__btn${i === 0 ? ' is-active' : ''}"
        data-forma-jump="${i}"
        aria-label="Go to step ${i + 1}: ${step.title}"
      >0${i + 1}</button>`
    )
    .join('');

  sectionEl.innerHTML = `
    <div class="forma-scroll-track" id="forma-scroll-track">
      <div class="forma-sticky" id="forma-sticky">
        <div class="forma-layout">
          <h2 class="forma-brand-title" id="forma-brand-title">Forma</h2>

          <div class="forma-canvas-col">
            ${buildStageSvg()}
          </div>

          <div class="forma-details">
            <div class="forma-step-stack" id="forma-step-stack">
              ${stepsHtml}
            </div>

            <div class="forma-progress-bar" aria-hidden="true">
              <div class="forma-progress-bar__fill" id="forma-progress-fill"></div>
            </div>

            <div class="forma-step-nav" role="navigation" aria-label="Forma walkthrough steps">
              ${navDotsHtml}
            </div>

            <div class="forma-left__actions">
              <a
                href="${FORMA_SHOWCASE.liveUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="gs-btn-primary forma-left__cta gs-pressable"
              >
                <span>Open Forma</span>
                <span class="gs-outbound-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Cache SVG & DOM references for zero-allocation 60fps updates
  const svgEl = sectionEl.querySelector('#forma-canvas-svg');
  const composerEl = sectionEl.querySelector('#forma-composer');
  const composerBox = sectionEl.querySelector('#forma-composer-box');
  const placeholderEl = sectionEl.querySelector('#forma-composer-placeholder');
  const typedEl = sectionEl.querySelector('#forma-composer-typed');
  const caretEl = sectionEl.querySelector('#forma-caret');
  const sendCircle = sectionEl.querySelector('#forma-send-circle');
  const sendBtnGroup = sectionEl.querySelector('#forma-send-btn');

  const bubbleEl = sectionEl.querySelector('#forma-user-bubble');
  const headerEl = sectionEl.querySelector('#forma-resp-header');
  const equationEl = sectionEl.querySelector('#forma-resp-equation');
  const diagramHeadEl = sectionEl.querySelector('#forma-diagram-head');
  const chloroplastEl = sectionEl.querySelector('#forma-chloroplast');
  const controlsEl = sectionEl.querySelector('#forma-controls');

  const sunRaysEl = sectionEl.querySelector('#forma-sun-rays');
  const calvinRingEl = sectionEl.querySelector('#forma-calvin-ring');
  const statusLabelEl = sectionEl.querySelector('#forma-status-label');
  const sliderFillEl = sectionEl.querySelector('#forma-slider-fill');
  const sliderThumbEl = sectionEl.querySelector('#forma-slider-thumb');
  const sliderHitEl = sectionEl.querySelector('#forma-slider-hit');
  const sunPctEl = sectionEl.querySelector('#forma-sun-pct');

  const barAtp = sectionEl.querySelector('#forma-bar-atp');
  const barO2 = sectionEl.querySelector('#forma-bar-o2');
  const barGlu = sectionEl.querySelector('#forma-bar-glu');
  const valAtp = sectionEl.querySelector('#forma-val-atp');
  const valO2 = sectionEl.querySelector('#forma-val-o2');
  const valGlu = sectionEl.querySelector('#forma-val-glu');

  const o2Bubble1 = sectionEl.querySelector('#forma-o2-b1');
  const o2Bubble2 = sectionEl.querySelector('#forma-o2-b2');

  const stageLightEl = sectionEl.querySelector('#forma-stage-light');
  const stageCalvinEl = sectionEl.querySelector('#forma-stage-calvin');
  const stageCarriersEl = sectionEl.querySelector('#forma-stage-carriers');

  const cursorEl = sectionEl.querySelector('#forma-cursor');
  const clickRingEl = sectionEl.querySelector('#forma-click-ring');

  const progressFillEl = sectionEl.querySelector('#forma-progress-fill');
  const stepCopyEls = Array.from(sectionEl.querySelectorAll('.forma-step-copy'));
  const stepNavBtns = Array.from(sectionEl.querySelectorAll('.forma-step-nav__btn'));
  const viewTabEls = Array.from(sectionEl.querySelectorAll('[data-chloroplast-view]'));
  const presetEls = Array.from(sectionEl.querySelectorAll('[data-sun-preset]'));
  const brandTitleEl = sectionEl.querySelector('#forma-brand-title');

  let activeStepIdx = 0;
  let activeView = 'overview';
  let currentProgress = 0;
  let manualSunlight = null;
  let manualLockProgress = null;
  let isDraggingSlider = false;
  let st = null;

  function applyStageView(view) {
    activeView = view;
    viewTabEls.forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.chloroplastView === view);
    });
    if (stageLightEl && stageCalvinEl && stageCarriersEl) {
      if (view === 'light') {
        stageLightEl.style.opacity = '1';
        stageCarriersEl.style.opacity = '0.55';
        stageCalvinEl.style.opacity = '0.28';
      } else if (view === 'calvin') {
        stageLightEl.style.opacity = '0.28';
        stageCarriersEl.style.opacity = '0.55';
        stageCalvinEl.style.opacity = '1';
      } else {
        stageLightEl.style.opacity = '1';
        stageCarriersEl.style.opacity = '1';
        stageCalvinEl.style.opacity = '1';
      }
    }
  }

  function applySunlight(pct, extraSpinDeg = 0) {
    const clampedPct = Math.max(0, Math.min(100, pct));
    const ratio = clampedPct / 100;
    const tx = SLIDER_X + SLIDER_W * ratio;
    const rates = computeRates(clampedPct);

    sliderFillEl?.setAttribute('x2', tx.toFixed(1));
    sliderThumbEl?.setAttribute('cx', tx.toFixed(1));
    if (sunPctEl) sunPctEl.textContent = `${Math.round(clampedPct)}%`;

    if (statusLabelEl) {
      statusLabelEl.textContent = rates.status;
      statusLabelEl.setAttribute('fill', rates.statusColor);
    }

    if (sunRaysEl) {
      sunRaysEl.style.opacity = (0.18 + ratio * 0.82).toFixed(2);
    }

    if (calvinRingEl) {
      const spin = ratio * 150 + extraSpinDeg;
      calvinRingEl.setAttribute('transform', `rotate(${spin.toFixed(1)} 556 356)`);
    }

    if (barAtp) barAtp.setAttribute('width', ((rates.atp / 100) * BAR_W).toFixed(1));
    if (barO2) barO2.setAttribute('width', ((rates.o2 / 100) * BAR_W).toFixed(1));
    if (barGlu) barGlu.setAttribute('width', ((rates.glucose / 100) * BAR_W).toFixed(1));
    if (valAtp) valAtp.textContent = `${rates.atp}%`;
    if (valO2) valO2.textContent = `${rates.o2}%`;
    if (valGlu) valGlu.textContent = `${rates.glucose}%`;

    if (o2Bubble1) o2Bubble1.setAttribute('cy', (460 - ratio * 16).toFixed(1));
    if (o2Bubble2) o2Bubble2.setAttribute('cy', (468 - ratio * 12).toFixed(1));

    presetEls.forEach((pEl) => {
      const pv = Number(pEl.dataset.sunPreset);
      pEl.classList.toggle('is-active', Math.abs(pv - clampedPct) <= 6);
    });
  }

  function setStep(idx) {
    if (idx === activeStepIdx) return;
    activeStepIdx = idx;
    stepCopyEls.forEach((el, i) => el.classList.toggle('is-active', i === idx));
    stepNavBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === idx));
  }

  function updateClickRing(cx, cy, localT) {
    if (!clickRingEl) return;
    if (localT <= 0 || localT >= 1) {
      clickRingEl.setAttribute('opacity', '0');
      return;
    }
    const r = lerp(5, 22, easeOutCubic(localT));
    const op = Math.sin(localT * Math.PI) * 0.72;
    clickRingEl.setAttribute('cx', cx.toFixed(1));
    clickRingEl.setAttribute('cy', cy.toFixed(1));
    clickRingEl.setAttribute('r', r.toFixed(1));
    clickRingEl.setAttribute('opacity', op.toFixed(3));
  }

  function applyProgress(rawP) {
    const p = clamp(rawP);
    currentProgress = p;

    if (manualLockProgress !== null && Math.abs(p - manualLockProgress) > 0.03) {
      manualSunlight = null;
      manualLockProgress = null;
    }

    if (progressFillEl) {
      progressFillEl.style.transform = `scaleX(${Math.max(0.04, p).toFixed(3)})`;
    }

    // Active left editorial step
    const nextStep = p < 0.22 ? 0 : p < 0.44 ? 1 : p < 0.72 ? 2 : 3;
    setStep(nextStep);

    // 1. Composer entrance + smooth zoom-in toward center canvas while typing, then glide home
    const compIn = easeOutCubic(mapRange(p, 0.0, 0.14));
    const zoomHoldOut = easeInOutCubic(mapRange(p, 0.42, 0.56));
    const zoomPresence = 1 - zoomHoldOut; // 1 while introducing & typing, 0 once sent & diagram draws
    const compScale = lerp(0.92, 1.1, compIn) * (1 - zoomHoldOut) + 1.0 * zoomHoldOut;
    const compLiftY = (1 - compIn) * 26 + zoomPresence * -235;
    const originX = 410;
    const originY = 634;
    if (composerEl) {
      composerEl.setAttribute('opacity', compIn.toFixed(3));
      composerEl.setAttribute(
        'transform',
        `translate(0, ${compLiftY.toFixed(1)}) translate(${originX}, ${originY}) scale(${compScale.toFixed(3)}) translate(${-originX}, ${-originY})`
      );
    }

    const toComposerStage = (lx, ly) => ({
      x: originX + (lx - originX) * compScale,
      y: originY + (ly - originY) * compScale + compLiftY,
    });

    // Focus highlight when typing
    const isFocused = p >= 0.17 && p < 0.42;
    composerBox?.setAttribute('stroke', isFocused ? '#1D4ED8' : 'rgba(11,13,18,0.16)');

    // 2. Typing "Explain Photosynthesis"
    const prompt = FORMA_SHOWCASE.promptText;
    const typeP = mapRange(p, 0.22, 0.36);
    const hasSent = p >= 0.42;
    const visibleChars = hasSent ? 0 : Math.round(typeP * prompt.length);
    const typedStr = prompt.slice(0, visibleChars);

    if (typedEl) typedEl.textContent = typedStr;
    if (placeholderEl) {
      placeholderEl.setAttribute('opacity', visibleChars > 0 ? '0' : '1');
    }

    // Caret positioning (exact measured SVG text length)
    if (caretEl) {
      if (isFocused && !hasSent && visibleChars <= prompt.length) {
        let textLen = typedStr.length * 7.4;
        if (typedEl && typeof typedEl.getComputedTextLength === 'function' && typedStr.length > 0) {
          try {
            textLen = typedEl.getComputedTextLength();
          } catch {
            // fallback approximation
          }
        }
        caretEl.setAttribute('x', (34 + textLen + 2).toFixed(1));
        const blink = Math.floor(p * 42) % 2 === 0 ? 1 : 0.35;
        caretEl.setAttribute('opacity', blink.toFixed(2));
      } else {
        caretEl.setAttribute('opacity', '0');
      }
    }

    // Send button readiness & press feedback
    const readyToSend = visibleChars === prompt.length && !hasSent;
    const sendClickT = mapRange(p, 0.39, 0.435);
    if (sendCircle) {
      sendCircle.setAttribute('fill', readyToSend ? '#1D4ED8' : hasSent ? '#0B0D12' : 'rgba(11,13,18,0.16)');
    }
    if (sendBtnGroup) {
      const pressScale = sendClickT > 0.2 && sendClickT < 0.8 ? 0.91 : 1;
      sendBtnGroup.setAttribute(
        'transform',
        `translate(772 634) scale(${pressScale}) translate(-772 -634)`
      );
    }

    // 3. Sent user prompt bubble rises
    const bubbleIn = easeOutCubic(mapRange(p, 0.42, 0.49));
    if (bubbleEl) {
      bubbleEl.setAttribute('opacity', bubbleIn.toFixed(3));
      bubbleEl.setAttribute('transform', `translate(0, ${((1 - bubbleIn) * 16).toFixed(1)})`);
    }

    // 4. Response header, equation, diagram, controls reveal
    const hdrIn = easeOutCubic(mapRange(p, 0.47, 0.54));
    if (headerEl) {
      headerEl.setAttribute('opacity', hdrIn.toFixed(3));
      headerEl.setAttribute('transform', `translate(0, ${((1 - hdrIn) * 14).toFixed(1)})`);
    }

    const eqIn = easeOutCubic(mapRange(p, 0.52, 0.58));
    if (equationEl) {
      equationEl.setAttribute('opacity', eqIn.toFixed(3));
      equationEl.setAttribute('transform', `translate(0, ${((1 - eqIn) * 12).toFixed(1)})`);
    }

    const dHeadIn = easeOutCubic(mapRange(p, 0.56, 0.62));
    if (diagramHeadEl) {
      diagramHeadEl.setAttribute('opacity', dHeadIn.toFixed(3));
      diagramHeadEl.setAttribute('transform', `translate(0, ${((1 - dHeadIn) * 10).toFixed(1)})`);
    }

    const chloroIn = easeOutCubic(mapRange(p, 0.58, 0.68));
    if (chloroplastEl) {
      chloroplastEl.setAttribute('opacity', chloroIn.toFixed(3));
      chloroplastEl.setAttribute('transform', `translate(0, ${((1 - chloroIn) * 14).toFixed(1)})`);
    }

    const ctrlIn = easeOutCubic(mapRange(p, 0.65, 0.72));
    if (controlsEl) {
      controlsEl.setAttribute('opacity', ctrlIn.toFixed(3));
      controlsEl.setAttribute('transform', `translate(0, ${((1 - ctrlIn) * 10).toFixed(1)})`);
    }

    // 5. Sunlight value driven by scroll drag in Step 4 (or manual override)
    const dragT = easeInOutCubic(mapRange(p, 0.74, 0.94));
    const scrollSun = lerp(32, 100, dragT);
    const effectiveSun = manualSunlight !== null ? manualSunlight : scrollSun;
    applySunlight(effectiveSun, p * 48);

    // 6. Animated cursor path (stays pixel-locked to zoomed composer during intro & typing)
    let cx = 640;
    let cy = 540;
    let cOp = 0;

    const inputTarget = toComposerStage(178, 626);
    const sendTarget = toComposerStage(772, 634);

    if (p < 0.04) {
      cOp = 0;
    } else if (p < 0.17) {
      const t = easeInOutCubic(mapRange(p, 0.04, 0.17));
      cx = lerp(520, inputTarget.x, t);
      cy = lerp(inputTarget.y - 96, inputTarget.y, t);
      cOp = mapRange(p, 0.04, 0.09);
    } else if (p < 0.35) {
      cx = inputTarget.x;
      cy = inputTarget.y;
      cOp = 0.88;
    } else if (p < 0.42) {
      const t = easeInOutCubic(mapRange(p, 0.35, 0.4));
      cx = lerp(inputTarget.x, sendTarget.x, t);
      cy = lerp(inputTarget.y, sendTarget.y, t);
      cOp = 1;
    } else if (p < 0.7) {
      const t = easeInOutCubic(mapRange(p, 0.44, 0.56));
      cx = lerp(sendTarget.x, 742, t);
      cy = lerp(sendTarget.y, 466, t);
      cOp = lerp(1, 0, mapRange(p, 0.5, 0.64));
    } else {
      const arrive = easeInOutCubic(mapRange(p, 0.7, 0.75));
      const thumbX = SLIDER_X + SLIDER_W * (effectiveSun / 100);
      cx = lerp(660, thumbX, arrive);
      cy = lerp(450, SLIDER_Y, arrive);
      cOp = mapRange(p, 0.7, 0.74) * (manualSunlight !== null ? 0.25 : 1);
    }

    if (cursorEl) {
      cursorEl.setAttribute('transform', `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`);
      cursorEl.setAttribute('opacity', cOp.toFixed(3));
    }

    // Click ripple moments (input click & send click locked to zoomed composer)
    if (p >= 0.17 && p <= 0.22) {
      updateClickRing(inputTarget.x, inputTarget.y, mapRange(p, 0.17, 0.22));
    } else if (p >= 0.4 && p <= 0.45) {
      updateClickRing(sendTarget.x, sendTarget.y, mapRange(p, 0.4, 0.45));
    } else {
      updateClickRing(0, 0, 0);
    }
  }

  // Interactive SVG controls: stage view tabs
  viewTabEls.forEach((tab) => {
    const handler = () => {
      const view = tab.dataset.chloroplastView;
      if (view) applyStageView(view);
    };
    tab.addEventListener('click', handler);
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  });

  // Interactive SVG controls: sunlight preset pills
  presetEls.forEach((pEl) => {
    const handler = () => {
      const val = Number(pEl.dataset.sunPreset);
      if (Number.isFinite(val)) {
        manualSunlight = val;
        manualLockProgress = currentProgress;
        applySunlight(val, currentProgress * 48);
      }
    };
    pEl.addEventListener('click', handler);
    pEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  });

  // Interactive SVG slider dragging
  function updateSunFromPointer(clientX) {
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    if (!rect.width) return;
    const svgX = ((clientX - rect.left) / rect.width) * 820;
    const pct = clamp((svgX - SLIDER_X) / SLIDER_W) * 100;
    manualSunlight = pct;
    manualLockProgress = currentProgress;
    applySunlight(pct, currentProgress * 48);
  }

  function onWindowPointerMove(e) {
    if (!isDraggingSlider) return;
    updateSunFromPointer(e.clientX);
  }

  function onWindowPointerUp() {
    isDraggingSlider = false;
  }

  sliderHitEl?.addEventListener('pointerdown', (e) => {
    isDraggingSlider = true;
    sliderHitEl.setPointerCapture?.(e.pointerId);
    updateSunFromPointer(e.clientX);
  });

  window.addEventListener('pointermove', onWindowPointerMove);
  window.addEventListener('pointerup', onWindowPointerUp);

  // Left panel step jump buttons
  const stepTargets = [0.1, 0.34, 0.66, 0.92];
  stepNavBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      if (st) {
        const y = st.start + (st.end - st.start) * stepTargets[i];
        window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        applyProgress(stepTargets[i]);
      }
    });
  });

  // Soft pink cursor-proximity hover color glow on pinned "Forma" heading
  function onBrandPointerMove(e) {
    if (!brandTitleEl) return;
    const rect = brandTitleEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    brandTitleEl.style.setProperty('--pink-x', `${x.toFixed(1)}px`);
    brandTitleEl.style.setProperty('--pink-y', `${y.toFixed(1)}px`);
    brandTitleEl.classList.add('is-pink-hover');
  }

  function onBrandPointerLeave() {
    brandTitleEl?.classList.remove('is-pink-hover');
  }

  brandTitleEl?.addEventListener('pointermove', onBrandPointerMove);
  brandTitleEl?.addEventListener('pointerleave', onBrandPointerLeave);

  const isTouchDevice =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: none)').matches;
  const trackEl = sectionEl.querySelector('#forma-scroll-track');

  if (!IS_SCREENSHOT_MODE && !prefersReducedMotion() && trackEl) {
    applyProgress(0.06);
    st = ScrollTrigger.create({
      trigger: trackEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: isTouchDevice ? true : 0.35,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        applyProgress(self.progress);
      },
    });
  } else {
    // Reduced motion or screenshot mode: show the complete interactive diagram immediately
    applyProgress(0.88);
  }

  return {
    getSectionElement: () => sectionEl,
    setDeterministic: (modeOrProgress = 0.88) => {
      const p =
        typeof modeOrProgress === 'number'
          ? modeOrProgress
          : modeOrProgress === 'type'
            ? 0.31
            : modeOrProgress === 'diagram'
              ? 0.68
              : 0.88;
      applyProgress(p);
    },
    destroy: () => {
      st?.kill();
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      brandTitleEl?.removeEventListener('pointermove', onBrandPointerMove);
      brandTitleEl?.removeEventListener('pointerleave', onBrandPointerLeave);
    },
  };
}
