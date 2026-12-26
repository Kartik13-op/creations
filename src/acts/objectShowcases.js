/**
 * Chapter II: [ Solving Real World Problems ]
 * - Gate II (#gate-objects): Expanding pure-white bracket curtain
 * - Full-bleed parallax pastel sky backdrop scrolling smoothly behind all 4 sections
 * - Borderless frosted glass text panels (blur background, zero border color)
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SOLVING_PROBLEMS_BG, SOLVING_PROBLEMS_SECTIONS } from '../data/catalog.js';
import { IS_SCREENSHOT_MODE, prefersReducedMotion } from '../state/store.js';

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothRange(x, a, b) {
  if (x <= a) return 0;
  if (x >= b) return 1;
  const t = (x - a) / (b - a);
  return t * t * (3 - 2 * t);
}

export function initObjectShowcases() {
  const cleanups = [];
  const triggers = [];

  // =========================================================================
  // CHAPTER GATE II: [ Solving Real World Problems ] Expanding Curtain
  // =========================================================================
  const gateEl = document.getElementById('gate-objects');
  const gateFill = document.getElementById('gate-objects-fill');
  const gateLeftBracket = gateEl?.querySelector('.chapter-gate__bracket--left');
  const gateRightBracket = gateEl?.querySelector('.chapter-gate__bracket--right');
  const gateWord = gateEl?.querySelector('.chapter-gate__word');

  function applyGateObjects(progress) {
    const p = clamp01(progress);
    const expand = smoothRange(p, 0.05, 0.85);
    if (gateFill) {
      const sx = 0.04 + expand * 0.96;
      gateFill.style.transform = `scaleX(${sx.toFixed(4)})`;
    }
    if (gateLeftBracket) {
      const shift = (1 - expand) * 24;
      gateLeftBracket.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
    }
    if (gateRightBracket) {
      const shift = -(1 - expand) * 24;
      gateRightBracket.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
    }
    if (gateWord) {
      const alpha = 0.35 + expand * 0.65;
      gateWord.style.opacity = alpha.toFixed(3);
    }
  }

  if (gateEl && !prefersReducedMotion()) {
    applyGateObjects(0);
    triggers.push(
      ScrollTrigger.create({
        trigger: gateEl,
        start: 'top 88%',
        end: 'bottom 25%',
        scrub: IS_SCREENSHOT_MODE ? false : 0.22,
        onUpdate: (self) => applyGateObjects(self.progress),
      })
    );
  } else if (gateEl) {
    applyGateObjects(1);
  }

  // =========================================================================
  // 4 DEDICATED INLINE SECTIONS + PARALLAX PASTEL SKY BACKDROP
  // =========================================================================
  const mountEl = document.getElementById('solving-problems-mount');
  const sectionMap = {};

  if (mountEl) {
    mountEl.innerHTML = '';

    // Sticky oversized atmospheric parallax sky wrapper spanning all 4 sections
    const bgStage = document.createElement('div');
    bgStage.className = 'solve-parallax-stage';
    bgStage.setAttribute('aria-hidden', 'true');
    bgStage.innerHTML = `
      <div class="solve-parallax-stage__sticky">
        <img
          class="solve-parallax-stage__img"
          id="solve-parallax-img"
          src="${SOLVING_PROBLEMS_BG}"
          alt=""
          decoding="async"
        />
      </div>
    `;
    mountEl.appendChild(bgStage);

    const parallaxImgEl = bgStage.querySelector('#solve-parallax-img');
    if (parallaxImgEl && !IS_SCREENSHOT_MODE && !prefersReducedMotion()) {
      const bgTween = gsap.fromTo(
        parallaxImgEl,
        { yPercent: -10, scale: 1.14 },
        {
          yPercent: 10,
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: mountEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.25,
          },
        }
      );
      if (bgTween.scrollTrigger) triggers.push(bgTween.scrollTrigger);
    }

    SOLVING_PROBLEMS_SECTIONS.forEach((item) => {
      const section = document.createElement('section');
      section.id = item.id;
      section.className = `solve-section solve-section--media-${item.mediaSide}`;
      section.setAttribute('aria-label', item.title);

      section.innerHTML = `
        <div class="solve-section__inner">
          <div class="solve-section__media-col">
            <div class="solve-card__frame${item.lightFrame ? ' solve-card__frame--light' : ''}">
              <div class="solve-card__viewport">
                <img
                  class="solve-card__img"
                  src="${item.image}"
                  alt="${item.imageAlt}"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div class="solve-section__info-col">
            <h3 class="solve-info__title">${item.title}</h3>
            <p class="solve-info__desc">${item.description}</p>

            <div class="solve-metrics" role="list" aria-label="${item.title} highlights">
              ${item.metrics
                .map(
                  (m) => `
                <div class="solve-metric" role="listitem">
                  <span class="solve-metric__val">${m.value}</span>
                  <span class="solve-metric__label">${m.label}</span>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="solve-info__actions">
              <a
                class="gs-btn-primary solve-info__repo-link gs-pressable"
                href="${item.outboundUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>${item.ctaLabel || 'View on GitHub'}</span>
                <span class="gs-outbound-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      `;

      if (!IS_SCREENSHOT_MODE && !prefersReducedMotion()) {
        const mediaEl = section.querySelector('.solve-card__frame');
        if (mediaEl) {
          const tween = gsap.fromTo(
            mediaEl,
            { y: 18 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.35,
              },
            }
          );
          if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
        }
      }

      mountEl.appendChild(section);
      sectionMap[item.id] = section;
    });
  }

  return {
    getSectionElement(name) {
      if (name === 'gate-objects') return gateEl;
      return sectionMap[name] || null;
    },
    getScrollTrigger() {
      return null;
    },
    setDeterministic(name, scrub = 0.0) {
      document.body.classList.remove('is-cobalt-polarity');
      if (name === 'gate-objects') {
        applyGateObjects(scrub);
      }
    },
    destroy() {
      triggers.forEach((t) => t.kill());
      cleanups.forEach((fn) => fn());
    },
  };
}
