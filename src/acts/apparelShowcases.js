/**
 * Highlights & AI Experiments Acts:
 * - Gate I (#gate-apparel): Expanding [ Highlights ] curtain
 * - 01 AI World Model (#piece-sweatshirt): Sticky left rollout video + clean heading & paragraph
 * - 03 Scroll-Scrubbed AI Collection Deck (#piece-black-tee):
 *   ai-cupcake-snake, ai-driven-car, easy-rag, and "More AI Projects"
 *   Full-viewport pinned scrub with rubber-band spring + snap.
 *   Videos play unobstructed on the active card; description overlay appears ONLY on mouse hover.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SWEATSHIRT_SHOWCASE,
  SOCKS_TRIPTYCH,
  webPhoto,
} from '../data/catalog.js';
import { IS_SCREENSHOT_MODE, prefersReducedMotion } from '../state/store.js';
import { mountPieceActionBar } from '../ui/pieceActionBar.js';

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothRange(x, a, b) {
  if (x <= a) return 0;
  if (x >= b) return 1;
  const t = (x - a) / (b - a);
  return t * t * (3 - 2 * t);
}

const UPCOMING_CARD_SVG = `
  <svg class="ai-card__placeholder-svg" viewBox="0 0 360 460" aria-hidden="true">
    <defs>
      <pattern id="ai-deck-grid" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(11,13,18,0.08)" stroke-width="1" />
      </pattern>
    </defs>
    <rect width="360" height="460" fill="url(#ai-deck-grid)" />
    <g stroke="rgba(11,13,18,0.18)" stroke-width="1" fill="none">
      <rect x="64" y="136" width="232" height="188" stroke-dasharray="4 4" />
      <line x1="180" y1="96" x2="180" y2="364" stroke="rgba(37,99,235,0.22)" />
      <line x1="36" y1="230" x2="324" y2="230" stroke="rgba(37,99,235,0.22)" />
      <rect x="164" y="214" width="32" height="32" fill="#FFFFFF" stroke="rgba(11,13,18,0.34)" />
    </g>
    <g stroke="#0B0D12" stroke-width="1.4" stroke-linecap="square">
      <line x1="180" y1="223" x2="180" y2="237" />
      <line x1="173" y1="230" x2="187" y2="230" />
    </g>
  </svg>
`;

export function initApparelShowcases() {
  const cleanups = [];
  const triggers = [];

  // =========================================================================
  // CHAPTER GATE I: [ Highlights ] Expanding Curtain
  // =========================================================================
  const gateEl = document.getElementById('gate-apparel');
  const gateFill = document.getElementById('gate-apparel-fill');
  const gateLeftBracket = gateEl?.querySelector('.chapter-gate__bracket--left');
  const gateRightBracket = gateEl?.querySelector('.chapter-gate__bracket--right');
  const gateWord = gateEl?.querySelector('.chapter-gate__word');

  function applyGateApparel(progress) {
    const p = clamp01(progress);
    const expand = smoothRange(p, 0.05, 0.85);
    if (gateFill) {
      const sx = 0.04 + expand * 0.96;
      gateFill.style.transform = `scaleX(${sx.toFixed(4)})`;
    }
    if (gateLeftBracket) {
      const shift = (1 - expand) * 28;
      gateLeftBracket.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
    }
    if (gateRightBracket) {
      const shift = -(1 - expand) * 28;
      gateRightBracket.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
    }
    if (gateWord) {
      const alpha = 0.35 + expand * 0.65;
      gateWord.style.opacity = alpha.toFixed(3);
    }
  }

  if (gateEl && !prefersReducedMotion()) {
    applyGateApparel(0);
    triggers.push(
      ScrollTrigger.create({
        trigger: gateEl,
        start: 'top 88%',
        end: 'bottom 25%',
        scrub: IS_SCREENSHOT_MODE ? false : 0.22,
        onUpdate: (self) => applyGateApparel(self.progress),
      })
    );
  } else if (gateEl) {
    applyGateApparel(1);
  }

  // =========================================================================
  // 2. AI WORLD MODEL (01): Single Heading + Single Unified Description Paragraph
  // =========================================================================
  const sweatSection = document.getElementById('piece-sweatshirt');
  const sweatLayersMount = document.getElementById('sweatshirt-layers');
  const sweatBarEl = document.getElementById('sweatshirt-bar');

  if (sweatLayersMount) {
    sweatLayersMount.innerHTML = `
      <div class="piece-sweatshirt__editorial-header">
        <span class="piece-sweatshirt__kicker">01 · AI WORLD MODEL</span>
        <h3 class="piece-sweatshirt__headline">Neural World Simulator</h3>
        <p class="piece-sweatshirt__single-desc">
          Built in PyTorch, this neural world simulator learns to generate interactive video environments directly from raw, unlabeled footage—replacing hand-coded 3D geometry and shaders with learned visual dynamics. The pipeline begins by passing consecutive video frames through dense optical flow estimation to automatically infer camera ego-motion and scene velocity vectors without manual control telemetry. Next, a spatial convolutional autoencoder compresses high-dimensional frames into compact latent feature maps that preserve structure, depth cues, and lighting while discarding pixel noise. Conditioned on those inferred motion vectors and previous states, a latent-space transition U-Net predicts how perspective, occlusion, and illumination evolve step by step. During inference, live user steering inputs drive the autoregressive rollout loop directly inside the learned latent manifold, decoding coherent new frames in real time so you can move through and explore the simulated world seamlessly.
        </p>
      </div>
    `;
  }

  cleanups.push(mountPieceActionBar(sweatBarEl, SWEATSHIRT_SHOWCASE.productId));

  // =========================================================================
  // 3. SCROLL-SCRUBBED AI COLLECTION CARDS (#piece-black-tee)
  //    Full-viewport pinned scrub with smooth damped spring + rubber-band snap.
  //    Active card plays video cleanly unobstructed; details appear ONLY on mouse hover.
  //    On mobile, inactive cards minimize to compact strips; active card expands on scroll.
  // =========================================================================
  const deckSection = document.getElementById('piece-black-tee');
  const deckAccordion = document.getElementById('black-tee-accordion');

  const deckItems = [
    ...SOCKS_TRIPTYCH.map((item, idx) => ({
      id: item.title,
      index: `0${idx + 1}`,
      title: item.title,
      headline: item.headline,
      summary: item.summary,
      tags: item.outcomes.map((o) => `${o.value} · ${o.label}`),
      stem: item.stem,
      videoSrc: item.videoSrc || null,
      outboundUrl: item.outboundUrl,
      alt: item.alt,
      isUpcoming: false,
      isCover: idx === 2,
      isContained: idx < 2,
    })),
    {
      id: 'upcoming-ai',
      index: '04',
      title: 'More AI Projects',
      headline: 'Yet to be added to this collection',
      summary:
        'More AI projects are yet to be added to this collection—new small models, reinforcement learning sandboxes, and local tools are actively in progress and will land here as soon as they are built and ready to share.',
      tags: ['In Progress', 'Open Source Soon'],
      stem: null,
      videoSrc: null,
      outboundUrl: null,
      alt: 'Placeholder slot for upcoming AI projects',
      isUpcoming: true,
      isCover: false,
      isContained: false,
    },
  ];

  const cardEls = [];
  const videoEls = [];
  let deckTrigger = null;
  let activeIdx = 0;
  let springVals = [];
  let springVels = [];
  let springRunning = false;
  let lastTickMs = 0;

  function isStackedViewport() {
    return window.innerWidth <= 1023;
  }

  function syncVideos(idx) {
    videoEls.forEach((vid, i) => {
      if (!vid) return;
      if (i === idx) {
        vid.muted = true;
        vid.playsInline = true;
        vid.loop = true;
        const p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else if (!vid.paused) {
        vid.pause();
      }
    });
  }

  function writeCardFlex() {
    const stacked = isStackedViewport();
    cardEls.forEach((card, i) => {
      const w = springVals[i] ?? (i === activeIdx ? 1 : 0);
      if (stacked) {
        card.style.flexBasis = '52px';
        card.style.flexGrow = Math.max(0, w).toFixed(4);
      } else {
        card.style.flexBasis = '0%';
        // Allow gentle rubber-band overshoot on desktop flexGrow
        card.style.flexGrow = Math.max(0.72, 1 + w * 2.85).toFixed(4);
      }
    });
  }

  function syncSettled(isSettled) {
    cardEls.forEach((card, i) => {
      card.classList.toggle('is-settled', isSettled && i === activeIdx);
    });
  }

  function springStep() {
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTickMs) / 1000));
    lastTickMs = now;

    // Slightly underdamped spring for smooth rubber-band settle
    const stiffness = 195;
    const damping = 16.5;
    let settled = true;

    for (let i = 0; i < cardEls.length; i += 1) {
      const target = i === activeIdx ? 1 : 0;
      const disp = target - springVals[i];
      const accel = stiffness * disp - damping * springVels[i];
      springVels[i] += accel * dt;
      springVals[i] += springVels[i] * dt;

      if (Math.abs(disp) > 0.0015 || Math.abs(springVels[i]) > 0.0015) {
        settled = false;
      } else {
        springVals[i] = target;
        springVels[i] = 0;
      }
    }

    writeCardFlex();

    if (settled) {
      springRunning = false;
      gsap.ticker.remove(springStep);
      syncSettled(true);
    }
  }

  function ensureSpringRunning() {
    if (prefersReducedMotion()) return;
    syncSettled(false);
    if (springRunning) return;
    springRunning = true;
    lastTickMs = performance.now();
    gsap.ticker.add(springStep);
  }

  function setActiveIndex(nextIdx, instant = false) {
    const n = cardEls.length;
    if (!n) return;
    const clamped = Math.max(0, Math.min(n - 1, nextIdx));
    const changed = clamped !== activeIdx;
    activeIdx = clamped;

    cardEls.forEach((card, i) => {
      card.classList.toggle('is-active', i === activeIdx);
    });

    syncVideos(activeIdx);

    if (instant || prefersReducedMotion()) {
      for (let i = 0; i < n; i += 1) {
        springVals[i] = i === activeIdx ? 1 : 0;
        springVels[i] = 0;
      }
      writeCardFlex();
      if (springRunning) {
        springRunning = false;
        gsap.ticker.remove(springStep);
      }
      syncSettled(true);
      return;
    }

    if (changed) {
      ensureSpringRunning();
    }
  }

  function applyProgressToDeck(progress, instant = false) {
    const n = cardEls.length;
    if (!n) return;
    const p = clamp01(progress);
    const nextIdx = Math.min(n - 1, Math.floor(p * n));
    setActiveIndex(p >= 0.99 ? n - 1 : nextIdx, instant);
  }

  if (deckAccordion) {
    deckAccordion.innerHTML = deckItems
      .map((item) => {
        const mediaMod = item.isCover
          ? ' ai-card__media--cover'
          : item.isContained
            ? ' ai-card__media--contain'
            : '';

        const mediaHtml = item.isUpcoming
          ? `<div class="ai-card__media ai-card__media--placeholder">${UPCOMING_CARD_SVG}</div>`
          : item.videoSrc
            ? `<div class="ai-card__media${mediaMod}">
                <video
                  class="ai-card__media-el"
                  src="${item.videoSrc}"
                  poster="${webPhoto(item.stem)}"
                  autoplay
                  muted
                  loop
                  playsinline
                  preload="auto"
                  aria-label="${item.alt}"
                ></video>
              </div>`
            : `<div class="ai-card__media${mediaMod}">
                <img
                  class="ai-card__media-el"
                  src="${webPhoto(item.stem)}"
                  alt="${item.alt}"
                  loading="lazy"
                  decoding="async"
                />
              </div>`;

        const ctaHtml = item.outboundUrl
          ? `<a
              class="ai-card__cta"
              href="${item.outboundUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Open Repository</span>
              <span aria-hidden="true">↗</span>
            </a>`
          : '';

        const barLinkHtml = item.outboundUrl
          ? `<a
              class="ai-card__bar-link"
              href="${item.outboundUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open ${item.title} on GitHub"
            >GitHub ↗</a>`
          : '';

        return `
          <article
            class="ai-card${item.isUpcoming ? ' ai-card--upcoming' : ''}"
            data-ai-card="${item.id}"
            tabindex="0"
          >
            ${mediaHtml}

            <div class="ai-card__rest-label">
              <div class="ai-card__rest-meta">
                <span class="ai-card__rest-idx">${item.index}</span>
                <span class="ai-card__rest-title">${item.title}</span>
              </div>
              ${barLinkHtml}
            </div>

            <div class="ai-card__overlay">
              <div class="ai-card__overlay-inner">
                <span class="ai-card__eyebrow">${item.index} · ${item.title}</span>
                <h3 class="ai-card__headline">${item.headline}</h3>
                <p class="ai-card__desc">${item.summary}</p>
                <div class="ai-card__meta">
                  ${item.tags.map((t) => `<span class="ai-card__meta-item">${t}</span>`).join('')}
                </div>
                ${ctaHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    cardEls.push(...deckAccordion.querySelectorAll('.ai-card'));
    cardEls.forEach((card) => {
      videoEls.push(card.querySelector('video'));
      springVals.push(0);
      springVels.push(0);
    });

    // Clicking an inactive card smoothly scrolls straight to its snap stop
    cardEls.forEach((card, idx) => {
      const onClick = (e) => {
        if (e.target.closest('a')) return;
        if (!deckTrigger || cardEls.length <= 1) {
          setActiveIndex(idx, false);
          return;
        }
        const targetProgress = idx / (cardEls.length - 1);
        const targetY = deckTrigger.start + (deckTrigger.end - deckTrigger.start) * targetProgress;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      };
      card.addEventListener('click', onClick);
      cleanups.push(() => card.removeEventListener('click', onClick));
    });

    // Initialize card 0 immediately with live playing video
    setActiveIndex(0, true);

    if (deckSection && !prefersReducedMotion()) {
      const isTouch =
        typeof window !== 'undefined' &&
        (window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 1023);

      const n = cardEls.length;
      deckTrigger = ScrollTrigger.create({
        trigger: deckSection,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * 2.1)}`,
        pin: true,
        anticipatePin: 1,
        scrub: IS_SCREENSHOT_MODE ? false : true,
        snap: IS_SCREENSHOT_MODE
          ? false
          : {
              snapTo: (val) => Math.round(val * (n - 1)) / (n - 1),
              duration: { min: 0.24, max: 0.48 },
              delay: isTouch ? 0.08 : 0.14,
              ease: 'back.out(1.18)',
            },
        invalidateOnRefresh: true,
        onEnter: () => syncVideos(activeIdx),
        onEnterBack: () => syncVideos(activeIdx),
        onUpdate: (self) => applyProgressToDeck(self.progress, false),
        onRefresh: (self) => applyProgressToDeck(self.progress, true),
      });
      triggers.push(deckTrigger);
    }

    const onResize = () => writeCardFlex();
    window.addEventListener('resize', onResize, { passive: true });
    cleanups.push(() => window.removeEventListener('resize', onResize));
  }

  return {
    getSectionElement(name) {
      if (name === 'sweatshirt') return sweatSection;
      if (name === 'black-tee') return deckSection;
      if (name === 'gate-apparel') return gateEl;
      return null;
    },
    getScrollTrigger(name) {
      if (name === 'black-tee') return deckTrigger;
      return null;
    },
    setDeterministic(name, scrub = 0.0) {
      document.body.classList.remove('is-cobalt-polarity');
      if (name === 'gate-apparel') {
        applyGateApparel(scrub);
      } else if (name === 'black-tee') {
        applyProgressToDeck(scrub, true);
      }
    },
    destroy() {
      if (springRunning) {
        springRunning = false;
        gsap.ticker.remove(springStep);
      }
      triggers.forEach((t) => t.kill());
      cleanups.forEach((fn) => fn());
    },
  };
}
