/**
 * Highlights & AI Experiments Acts:
 * - Gate I (#gate-apparel): Expanding [ Highlights ] curtain
 * - 01 AI World Model (#piece-sweatshirt): Sticky left rollout video + ONE single clean heading & paragraph (zero parts/tables/panes)
 * - 02 4-Blade Kinetic Carousel (#piece-black-tee): TouchKeys, PixBoost, SOCD Cleaner, Windows Optimizer
 * - 03 Glitch-Free Hover-Interactive Triptych (#piece-socks): ai-cupcake-snake, ai-driven-car, easy-rag
 *   Uses stationary fixed-footprint .socks-slot containers for pointer hit-testing so expanding media
 *   to its original natural aspect ratio never escapes the mouse pointer or flickers.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SWEATSHIRT_SHOWCASE,
  BLACK_TEE_FRAMES,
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

function drawDotMatrixMote(ctx, cx, cy, radius, rot = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  const arm = radius * 1.15;
  const t = Math.max(1, radius * 0.34);
  ctx.fillRect(-arm, -t * 0.5, arm * 2, t);
  ctx.fillRect(-t * 0.5, -arm, t, arm * 2);
  ctx.restore();
}

export function initApparelShowcases({ onNavigateToSection } = {}) {
  const cleanups = [];
  const triggers = [];

  const onKeyActivate = (fn) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };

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
  //    Zero panes, zero separate parts or tables, left video stays sticky.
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
  // 3. 4-BLADE KINETIC CAROUSEL: TouchKeys, PixBoost, SOCD Cleaner, Windows Optimizer
  // =========================================================================
  const blackSection = document.getElementById('piece-black-tee');
  const blackPin = document.getElementById('black-tee-pin');
  const blackCone = document.getElementById('black-tee-cone');
  const blackMotesCanvas = document.getElementById('black-tee-motes');
  const blackAccordion = document.getElementById('black-tee-accordion');
  const blackDotsMount = document.getElementById('black-tee-dots');
  const blackBarEl = document.getElementById('black-tee-bar');

  const bladeEls = [];
  const bladeImgEls = [];
  const blackDots = [];
  let blackActiveIdx = 0;
  let blackScrollFocus = 0;
  let blackHoverFocus = null;
  let blackHoverArmed = false;
  let blackPointerAnchorX = null;
  let blackPointerAnchorY = null;
  let blackRenderedFocus = 0;
  let blackSt = null;

  const blackBarCtrl = mountPieceActionBar(blackBarEl, BLACK_TEE_FRAMES[0].productId, {
    onInspect: () => {
      const activeFrame = BLACK_TEE_FRAMES[blackActiveIdx];
      if (activeFrame?.targetSection) {
        onNavigateToSection?.(activeFrame.targetSection);
      }
    },
  });
  cleanups.push(blackBarCtrl);

  function clearBlackHoverState() {
    blackHoverFocus = null;
    blackHoverArmed = false;
    blackPointerAnchorX = null;
    blackPointerAnchorY = null;
  }

  if (blackAccordion) {
    BLACK_TEE_FRAMES.forEach((frame, idx) => {
      const blade = document.createElement('article');
      blade.className = `black-tee-blade${frame.lightBackdrop ? ' black-tee-blade--light' : ''}`;
      blade.dataset.bladeIdx = String(idx);
      if (idx === 0) blade.classList.add('is-active');
      blade.setAttribute('role', 'button');
      blade.setAttribute('tabindex', '0');
      blade.setAttribute('aria-label', `Jump to ${frame.title} section`);

      blade.innerHTML = `
        <span class="corner-tick corner-tick--dark corner-tick--tl" aria-hidden="true"></span>
        <span class="corner-tick corner-tick--dark corner-tick--tr" aria-hidden="true"></span>
        <span class="corner-tick corner-tick--dark corner-tick--bl" aria-hidden="true"></span>
        <span class="corner-tick corner-tick--dark corner-tick--br" aria-hidden="true"></span>
        <div class="black-tee-blade__clip">
          <img
            class="black-tee-blade__img"
            src="${webPhoto(frame.stem)}"
            alt="${frame.title} preview"
            style="object-position: ${frame.objectPosition};"
            decoding="async"
          />
          <div class="black-tee-blade__caption">
            <span class="black-tee-blade__caption-tag">0${idx + 1} · ${frame.tag}</span>
            <span class="black-tee-blade__caption-title">${frame.title} ↓</span>
          </div>
        </div>
      `;

      const onJumpSection = () => {
        if (frame.targetSection) {
          onNavigateToSection?.(frame.targetSection);
        }
      };
      const keyFn = onKeyActivate(onJumpSection);

      blade.addEventListener('click', onJumpSection);
      blade.addEventListener('keydown', keyFn);

      blackAccordion.appendChild(blade);
      bladeEls.push(blade);
      bladeImgEls.push(blade.querySelector('.black-tee-blade__img'));
    });

    const onMoveAccordion = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (blackPointerAnchorX === null || blackPointerAnchorY === null) {
        blackPointerAnchorX = e.clientX;
        blackPointerAnchorY = e.clientY;
        return;
      }
      if (!blackHoverArmed) {
        const movedDist = Math.hypot(
          e.clientX - blackPointerAnchorX,
          e.clientY - blackPointerAnchorY
        );
        if (movedDist < 6) return;
        blackHoverArmed = true;
      }
      const bladeEl =
        e.target instanceof Element ? e.target.closest('.black-tee-blade') : null;
      if (!bladeEl) return;
      const idx = Number(bladeEl.dataset.bladeIdx);
      if (Number.isInteger(idx) && idx >= 0 && idx < BLACK_TEE_FRAMES.length) {
        blackHoverFocus = idx;
      }
    };

    const onLeaveAccordion = () => {
      clearBlackHoverState();
    };
    blackAccordion.addEventListener('pointermove', onMoveAccordion);
    blackAccordion.addEventListener('pointerleave', onLeaveAccordion);
    cleanups.push(() => {
      blackAccordion.removeEventListener('pointermove', onMoveAccordion);
      blackAccordion.removeEventListener('pointerleave', onLeaveAccordion);
    });
  }

  if (blackDotsMount) {
    BLACK_TEE_FRAMES.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = 'piece-step-dot';
      if (idx === 0) dot.classList.add('is-active');
      blackDotsMount.appendChild(dot);
      blackDots.push(dot);
    });
  }

  function applyBlackFocusState(focusVal) {
    const clampedFocus = Math.max(0, Math.min(BLACK_TEE_FRAMES.length - 1, focusVal));
    blackActiveIdx = Math.round(clampedFocus);
    blackBarCtrl.setProductId(BLACK_TEE_FRAMES[blackActiveIdx].productId);

    bladeEls.forEach((blade, idx) => {
      const dist = Math.abs(clampedFocus - idx);
      const weight = Math.exp(-dist * dist * 2.35);
      const flexGrow = 0.85 + weight * 4.45;
      blade.style.flexGrow = flexGrow.toFixed(4);
      blade.classList.toggle('is-active', idx === blackActiveIdx);

      const img = bladeImgEls[idx];
      if (img) {
        const scale = 1.045 - weight * 0.045;
        img.style.transform = `scale(${scale.toFixed(4)})`;
      }
    });

    if (blackCone) {
      const beamCenterPct = 15 + (clampedFocus / 3) * 70;
      const beamTilt = (clampedFocus - 1.5) * 4.5;
      blackCone.style.left = `${beamCenterPct.toFixed(2)}%`;
      blackCone.style.transform = `translateX(-50%) rotate(${beamTilt.toFixed(2)}deg)`;
    }

    blackDots.forEach((d, idx) => d.classList.toggle('is-active', idx === blackActiveIdx));
  }

  function computeBlackTeeSequence(p) {
    if (p < 0.16) return 0.0;
    if (p < 0.34) return smoothRange(p, 0.16, 0.34);
    if (p < 0.48) return 1.0;
    if (p < 0.66) return 1.0 + smoothRange(p, 0.48, 0.66);
    if (p < 0.78) return 2.0;
    if (p < 0.92) return 2.0 + smoothRange(p, 0.78, 0.92);
    return 3.0;
  }

  const motes = Array.from({ length: 18 }, (_, i) => ({
    xOffset: (((i * 0.6180339) % 1) - 0.5) * 0.34,
    yNorm: (i * 0.381966) % 1,
    speedY: 0.022 + (i % 5) * 0.007,
    driftX: (i % 2 === 0 ? 1 : -1) * (0.006 + (i % 3) * 0.004),
    radius: 2.0 + (i % 4) * 0.85,
    alpha: 0.22 + (i % 4) * 0.14,
    phase: i * 1.17,
  }));

  function renderBlackTeeMotes(timeSec = 1.5, focusVal = 0) {
    if (!blackMotesCanvas) return;
    const rect = blackMotesCanvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const isCoarseMobile = window.matchMedia?.('(hover: none) and (pointer: coarse)')?.matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isCoarseMobile ? 1.25 : 1.75);
    const bw = Math.max(1, Math.round(rect.width * dpr));
    const bh = Math.max(1, Math.round(rect.height * dpr));
    if (blackMotesCanvas.width !== bw || blackMotesCanvas.height !== bh) {
      blackMotesCanvas.width = bw;
      blackMotesCanvas.height = bh;
    }
    const ctx = blackMotesCanvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const beamCenterNorm = 0.15 + clamp01(focusVal / 3) * 0.7;

    motes.forEach((m) => {
      const y = (((m.yNorm - timeSec * m.speedY) % 1) + 1) % 1;
      const x = beamCenterNorm + m.xOffset + Math.sin(timeSec * 0.7 + m.phase) * m.driftX * 2.5;
      const edgeFade = Math.sin(y * Math.PI);
      const alpha = m.alpha * edgeFade;
      if (alpha <= 0.02 || x < 0.02 || x > 0.98) return;

      ctx.fillStyle =
        m.radius > 3.2
          ? `rgba(11, 13, 18, ${(alpha * 0.42).toFixed(3)})`
          : `rgba(37, 99, 235, ${(alpha * 0.72).toFixed(3)})`;
      drawDotMatrixMote(
        ctx,
        x * rect.width,
        y * rect.height,
        m.radius,
        timeSec * 0.28 + m.phase
      );
    });
  }

  let blackVisible = false;
  const blackStartClock = performance.now();
  function onBlackTick() {
    if (!blackVisible || IS_SCREENSHOT_MODE || prefersReducedMotion()) return;
    const targetFocus = blackHoverFocus !== null ? blackHoverFocus : blackScrollFocus;
    blackRenderedFocus += (targetFocus - blackRenderedFocus) * 0.14;
    applyBlackFocusState(blackRenderedFocus);
    renderBlackTeeMotes((performance.now() - blackStartClock) * 0.001, blackRenderedFocus);
  }

  function applyBlackTeeProgress(progress) {
    const p = clamp01(progress);
    const nextScrollFocus = computeBlackTeeSequence(p);
    if (Math.abs(nextScrollFocus - blackScrollFocus) > 0.002) {
      clearBlackHoverState();
    }
    blackScrollFocus = nextScrollFocus;
    if (IS_SCREENSHOT_MODE || prefersReducedMotion() || !blackVisible) {
      blackRenderedFocus = blackScrollFocus;
      applyBlackFocusState(blackRenderedFocus);
    }
  }

  applyBlackTeeProgress(0);
  renderBlackTeeMotes(1.8, 0);

  const isTouchDevice = window.matchMedia?.('(hover: none)')?.matches;

  if (blackSection && !IS_SCREENSHOT_MODE && !prefersReducedMotion() && !isTouchDevice) {
    const blackIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          blackVisible = entry.isIntersecting;
          if (!blackVisible) {
            clearBlackHoverState();
          } else {
            renderBlackTeeMotes((performance.now() - blackStartClock) * 0.001, blackRenderedFocus);
          }
        });
      },
      { threshold: 0.02 }
    );
    blackIo.observe(blackSection);
    gsap.ticker.add(onBlackTick);
    cleanups.push(() => {
      blackIo.disconnect();
      gsap.ticker.remove(onBlackTick);
    });
  }

  if (blackSection && blackPin && !prefersReducedMotion()) {
    blackSt = ScrollTrigger.create({
      trigger: blackSection,
      pin: blackPin,
      start: 'top top',
      end: '+=215%',
      scrub: IS_SCREENSHOT_MODE ? false : isTouchDevice ? true : 0.30,
      snap:
        IS_SCREENSHOT_MODE || isTouchDevice
          ? undefined
          : {
              snapTo: [0.08, 0.41, 0.72, 0.96],
              duration: { min: 0.36, max: 0.65 },
              delay: 0.16,
              ease: 'power2.inOut',
              directional: false,
            },
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        applyBlackTeeProgress(self.progress);
        if (isTouchDevice) {
          blackRenderedFocus = blackScrollFocus;
          applyBlackFocusState(blackRenderedFocus);
        }
      },
    });
    triggers.push(blackSt);
  }

  // =========================================================================
  // 4. SCROLL-SYNCED 3-COLUMN RL SIMS & RAG SHOWCASE:
  //    Left: Stacked project titles highlighted on scroll
  //    Middle: Info narrative & outcomes cross-fading to active project
  //    Right: Live video / generated cover preview (click opens GitHub)
  // =========================================================================
  const socksSection = document.getElementById('piece-socks');
  const socksPin = document.getElementById('socks-pin');
  const socksTriptychEl = document.getElementById('socks-triptych');
  const socksBarEl = document.getElementById('socks-bar');

  const socksBarCtrl = mountPieceActionBar(socksBarEl, SOCKS_TRIPTYCH[0].productId);
  cleanups.push(socksBarCtrl);

  let socksSt = null;
  let activeRlIdx = 0;
  let lastScrollRlIdx = 0;
  const rlNavBtns = [];
  const rlInfoPanels = [];
  const rlMediaPanels = [];

  function setActiveRlProject(idx) {
    const safeIdx = Math.max(0, Math.min(SOCKS_TRIPTYCH.length - 1, idx));
    activeRlIdx = safeIdx;
    const activeItem = SOCKS_TRIPTYCH[safeIdx];
    if (activeItem) {
      socksBarCtrl.setProductId(activeItem.productId);
    }

    rlNavBtns.forEach((btn, i) => {
      const isAct = i === safeIdx;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    rlInfoPanels.forEach((panel, i) => {
      const isAct = i === safeIdx;
      panel.classList.toggle('is-active', isAct);
      panel.setAttribute('aria-hidden', isAct ? 'false' : 'true');
    });

    rlMediaPanels.forEach((panel, i) => {
      const isAct = i === safeIdx;
      panel.classList.toggle('is-active', isAct);
      panel.setAttribute('aria-hidden', isAct ? 'false' : 'true');
      const vid = panel.querySelector('video');
      if (vid) {
        if (isAct) {
          vid.play?.().catch(() => {});
        } else {
          vid.pause?.();
        }
      }
    });
  }

  if (socksTriptychEl) {
    socksTriptychEl.innerHTML = `
      <div class="rl-showcase">
        <div class="rl-showcase__left" role="tablist" aria-label="AI & RL projects">
          <span class="rl-showcase__eyebrow">AI &amp; RL SIMULATIONS</span>
          <div class="rl-showcase__titles">
            ${SOCKS_TRIPTYCH.map(
              (item, idx) => `
              <button
                type="button"
                role="tab"
                class="rl-nav-btn${idx === 0 ? ' is-active' : ''}"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
                data-rl-idx="${idx}"
              >
                <span class="rl-nav-btn__indicator" aria-hidden="true"></span>
                <span class="rl-nav-btn__title">${item.title}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="rl-showcase__middle">
          ${SOCKS_TRIPTYCH.map(
            (item, idx) => `
            <article
              class="rl-info-panel${idx === 0 ? ' is-active' : ''}"
              aria-hidden="${idx === 0 ? 'false' : 'true'}"
            >
              <h3 class="rl-info-panel__headline">${item.headline}</h3>
              <p class="rl-info-panel__summary">${item.summary}</p>
              <div class="rl-info-panel__outcomes">
                ${item.outcomes
                  .map(
                    (o) => `
                  <div class="rl-outcome">
                    <span class="rl-outcome__val">${o.value}</span>
                    <span class="rl-outcome__label">${o.label}</span>
                  </div>
                `
                  )
                  .join('')}
              </div>
              <a
                class="gs-btn-primary rl-info-panel__cta gs-pressable"
                href="${item.outboundUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Open Repository</span>
                <span class="gs-outbound-arrow" aria-hidden="true">↗</span>
              </a>
            </article>
          `
          ).join('')}
        </div>

        <div class="rl-showcase__right">
          ${SOCKS_TRIPTYCH.map((item, idx) => {
            const mediaEl = item.videoSrc
              ? `<video
                  class="rl-media-frame__el"
                  src="${item.videoSrc}"
                  poster="${webPhoto(item.stem)}"
                  autoplay
                  muted
                  loop
                  playsinline
                  preload="metadata"
                  aria-label="${item.alt}"
                ></video>`
              : `<img
                  class="rl-media-frame__el"
                  src="${webPhoto(item.stem)}"
                  alt="${item.alt}"
                  decoding="async"
                />`;

            return `
              <a
                class="rl-media-panel${idx === 0 ? ' is-active' : ''}"
                href="${item.outboundUrl}"
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden="${idx === 0 ? 'false' : 'true'}"
                aria-label="${item.title} — Open on GitHub"
              >
                <span class="corner-tick corner-tick--slate corner-tick--tl" aria-hidden="true"></span>
                <span class="corner-tick corner-tick--slate corner-tick--tr" aria-hidden="true"></span>
                <span class="corner-tick corner-tick--slate corner-tick--bl" aria-hidden="true"></span>
                <span class="corner-tick corner-tick--slate corner-tick--br" aria-hidden="true"></span>
                <div class="rl-media-frame">
                  ${mediaEl}
                </div>
              </a>
            `;
          }).join('')}
        </div>
      </div>
    `;

    rlNavBtns.push(...socksTriptychEl.querySelectorAll('.rl-nav-btn'));
    rlInfoPanels.push(...socksTriptychEl.querySelectorAll('.rl-info-panel'));
    rlMediaPanels.push(...socksTriptychEl.querySelectorAll('.rl-media-panel'));

    rlNavBtns.forEach((btn) => {
      const idx = Number(btn.dataset.rlIdx);
      btn.addEventListener('click', () => {
        setActiveRlProject(idx);
      });
      btn.addEventListener('pointerenter', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        setActiveRlProject(idx);
      });
    });

    setActiveRlProject(0);
  }

  function applySocksScrollProgress(progress) {
    const p = clamp01(progress);
    const nextIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
    if (nextIdx !== lastScrollRlIdx || nextIdx !== activeRlIdx) {
      lastScrollRlIdx = nextIdx;
      setActiveRlProject(nextIdx);
    }
  }

  const socksMm = gsap.matchMedia();
  if (socksSection && socksPin && !prefersReducedMotion()) {
    socksMm.add('(min-width: 1024px)', () => {
      socksSt = ScrollTrigger.create({
        trigger: socksSection,
        pin: socksPin,
        start: 'top top',
        end: '+=190%',
        scrub: IS_SCREENSHOT_MODE ? false : 0.25,
        snap: IS_SCREENSHOT_MODE
          ? undefined
          : {
              snapTo: [0.12, 0.5, 0.88],
              duration: { min: 0.3, max: 0.55 },
              delay: 0.14,
              ease: 'power2.inOut',
              directional: false,
            },
        invalidateOnRefresh: true,
        onUpdate: (self) => applySocksScrollProgress(self.progress),
      });
      triggers.push(socksSt);
      return () => {
        socksSt = null;
      };
    });
    cleanups.push(() => socksMm.revert());
  }

  return {
    getSectionElement(name) {
      if (name === 'sweatshirt') return sweatSection;
      if (name === 'black-tee') return blackSection;
      if (name === 'socks') return socksSection;
      if (name === 'gate-apparel') return gateEl;
      return null;
    },
    getScrollTrigger(name) {
      if (name === 'black-tee') return blackSt;
      if (name === 'socks') return socksSt;
      return null;
    },
    setDeterministic(name, scrub = 0.0) {
      document.body.classList.remove('is-cobalt-polarity');
      if (name === 'black-tee') {
        applyBlackTeeProgress(scrub);
        renderBlackTeeMotes(1.8, blackRenderedFocus);
      } else if (name === 'socks') {
        applySocksScrollProgress(scrub);
      } else if (name === 'gate-apparel') {
        applyGateApparel(scrub);
      }
    },
    destroy() {
      triggers.forEach((t) => t.kill());
      cleanups.forEach((fn) => fn());
    },
  };
}
