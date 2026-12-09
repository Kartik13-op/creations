/**
 * Act I: Pastel Sky + Persistent Frosted Blurry Glass Disc + Straight Side Prose
 * - At rest (scroll 0): pastel sky, centered frosted blurry disc, and "Kartik" / "Pawar" on sides.
 * - On scroll: sky glides with vertical parallax, "Kartik" / "Pawar" scroll straight up,
 *   the frosted glass disc remains centered, and straight unboxed prose fades in cleanly on the sides.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACT1_HERO_BG, HERO_SIDE_INFO } from '../data/catalog.js';
import { IS_SCREENSHOT_MODE, prefersReducedMotion } from '../state/store.js';

function smoothRange(x, a, b) {
  if (x <= a) return 0;
  if (x >= b) return 1;
  const t = (x - a) / (b - a);
  return t * t * (3 - 2 * t);
}

export function initAct1Hero({
  createSparkHeroCanvas,
  onPastHeroChange,
}) {
  const sectionEl = document.getElementById('act-1');
  const pinEl = document.getElementById('act-1-pin');
  const canvasEl = document.getElementById('hero-spark-canvas');
  const titleEl = document.getElementById('hero-title');
  const wordLeft = document.getElementById('hero-word-gemini');
  const wordRight = document.getElementById('hero-word-supply');
  const slideshowEl = document.getElementById('hero-slideshow');

  const sparkStage = createSparkHeroCanvas(canvasEl, {
    frameUrls: [],
    frameFocals: [],
    bgUrl: ACT1_HERO_BG,
    isScreenshotMode: IS_SCREENSHOT_MODE,
    reducedMotion: prefersReducedMotion(),
  });

  let currentProgress = 0;
  let scrollTriggerInstance = null;
  let leftProseEl = null;
  let rightProseEl = null;

  function buildSideProseDom() {
    if (!slideshowEl) return;
    slideshowEl.innerHTML = `
      <div class="hero-side-stage">
        <p class="hero-side-prose hero-side-prose--left">
          <span class="hero-side-prose__lead">${HERO_SIDE_INFO.leftLead}</span> ${HERO_SIDE_INFO.leftRest}
        </p>
        <p class="hero-side-prose hero-side-prose--right">
          <span class="hero-side-prose__lead">${HERO_SIDE_INFO.rightLead}</span> ${HERO_SIDE_INFO.rightRest}
        </p>
      </div>
    `;

    leftProseEl = slideshowEl.querySelector('.hero-side-prose--left');
    rightProseEl = slideshowEl.querySelector('.hero-side-prose--right');
  }

  buildSideProseDom();

  const pointer = {
    targetX: 0.5,
    targetY: 0.5,
    currentX: 0.5,
    currentY: 0.5,
    targetHover: 0,
    currentHover: 0,
  };

  function onPointerMove(e) {
    if (!pinEl) return;
    const rect = pinEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    if (nx < 0 || nx > 1 || ny < 0 || ny > 1) {
      pointer.targetHover = 0;
      return;
    }
    pointer.targetX = nx;
    pointer.targetY = ny;
    pointer.targetHover = 1;
  }

  function onPointerLeave() {
    pointer.targetHover = 0;
  }

  if (pinEl && !IS_SCREENSHOT_MODE) {
    pinEl.addEventListener('pointermove', onPointerMove, { passive: true });
    pinEl.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    window.addEventListener('blur', onPointerLeave, { passive: true });
  }

  function refreshTitleMask() {
    sparkStage.syncTitleOverlay?.(titleEl, wordLeft, wordRight);
  }

  function applyScrubProgress(progress) {
    const p = Math.max(0, Math.min(1, progress));
    currentProgress = p;

    // Stage 1 (0 -> 0.50): Name scrolls up, sky parallax glides, frosted disc tightens gently to frame side prose
    const discTighten = smoothRange(p, 0.04, 0.30);
    const discRadiusNorm = 0.255 - discTighten * 0.050; // 0.255 -> 0.205
    const bgParallax = smoothRange(p, 0.0, 0.95);
    const portraitZoom = smoothRange(p, 0.0, 0.95) * 0.22;

    const titleUp = smoothRange(p, 0.02, 0.30);
    const titleOpacity = 1 - smoothRange(p, 0.14, 0.30);
    const titleShiftNorm = titleUp * 0.58;

    // Stage 2 (0.52 -> 1.00): On the info view, disc flips 180° and expands toward us to unwrap [ Highlights ] below
    const flipPhase = smoothRange(p, 0.52, 0.72);
    const flipY = flipPhase * Math.PI;
    const apertureRaw = Math.max(0, Math.min(1, (p - 0.56) / 0.42));
    const apertureProgress =
      apertureRaw <= 0 ? 0 : apertureRaw >= 1 ? 1 : Math.pow(apertureRaw, 1.28);

    sparkStage.setState({
      flipY,
      apertureProgress,
      discRadiusNorm,
      portraitZoom,
      bgParallax,
      titleOpacity,
      titleShiftNorm,
    });

    const vh = window.innerHeight || 900;
    const shiftYPx = -titleUp * (vh * 0.52);

    if (wordLeft) {
      wordLeft.style.transform = `translate3d(0, ${shiftYPx.toFixed(1)}px, 0)`;
      wordLeft.style.opacity = String(titleOpacity.toFixed(3));
    }
    if (wordRight) {
      wordRight.style.transform = `translate3d(0, ${shiftYPx.toFixed(1)}px, 0)`;
      wordRight.style.opacity = String(titleOpacity.toFixed(3));
    }

    if (slideshowEl) {
      const proseIn = smoothRange(p, 0.16, 0.34);
      const proseOut = 1 - smoothRange(p, 0.50, 0.64);
      const proseReveal = proseIn * proseOut;
      const driftMid = smoothRange(p, 0.34, 0.54);

      slideshowEl.style.opacity = proseReveal.toFixed(3);
      slideshowEl.style.pointerEvents = proseReveal > 0.35 ? 'auto' : 'none';
      slideshowEl.style.clipPath = 'none';
      slideshowEl.classList.toggle('is-hidden-at-rest', proseReveal <= 0.02);

      const enterY = (1 - proseIn) * 26;
      const exitY = -(1 - proseOut) * 22;
      if (leftProseEl) {
        const yLeft = enterY - driftMid * 10 + exitY;
        leftProseEl.style.transform = `translate3d(0, ${yLeft.toFixed(1)}px, 0)`;
      }
      if (rightProseEl) {
        const yRight = enterY - driftMid * 18 + exitY;
        rightProseEl.style.transform = `translate3d(0, ${yRight.toFixed(1)}px, 0)`;
      }
    }

    if (pinEl) {
      const isDone = p >= 0.96;
      pinEl.style.pointerEvents = isDone ? 'none' : 'auto';
      pinEl.style.visibility = isDone ? 'hidden' : 'visible';
      pinEl.style.opacity = isDone ? '0' : '1';
    }

    onPastHeroChange?.(p >= 0.30);
  }

  const isTouchDevice =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: none)').matches;

  let isVisible = true;
  let introTl = null;
  const startClock = performance.now();

  function onTick() {
    if (!isVisible || IS_SCREENSHOT_MODE) return;
    const elapsed = (performance.now() - startClock) * 0.001;
    pointer.currentX += (pointer.targetX - pointer.currentX) * 0.10;
    pointer.currentY += (pointer.targetY - pointer.currentY) * 0.10;
    pointer.currentHover += (pointer.targetHover - pointer.currentHover) * 0.055;

    sparkStage.setState({
      time: prefersReducedMotion() ? 1.4 : elapsed,
      cursorX: pointer.currentX,
      cursorY: pointer.currentY,
      cursorHover: prefersReducedMotion() ? 0 : pointer.currentHover,
    });
    sparkStage.renderOnce();
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
      });
    },
    { threshold: 0.01 }
  );
  if (sectionEl) io.observe(sectionEl);

  if (sectionEl && pinEl && !prefersReducedMotion()) {
    document.body.classList.add('has-hero-portal-underlay');
    scrollTriggerInstance = ScrollTrigger.create({
      trigger: sectionEl,
      pin: pinEl,
      start: 'top top',
      end: '+=200%',
      scrub: IS_SCREENSHOT_MODE ? false : isTouchDevice ? true : 0.25,
      invalidateOnRefresh: true,
      onLeave: () => {
        onPastHeroChange?.(true);
        if (pinEl) {
          pinEl.style.visibility = 'hidden';
          pinEl.style.opacity = '0';
          pinEl.style.pointerEvents = 'none';
        }
      },
      onEnterBack: (self) => {
        onPastHeroChange?.(self.progress >= 0.30);
        if (pinEl) {
          const isDone = self.progress >= 0.96;
          pinEl.style.visibility = isDone ? 'hidden' : 'visible';
          pinEl.style.opacity = isDone ? '0' : '1';
          pinEl.style.pointerEvents = isDone ? 'none' : 'auto';
        }
      },
      onUpdate: (self) => {
        applyScrubProgress(self.progress);
        if (!IS_SCREENSHOT_MODE) {
          sparkStage.renderOnce();
        }
      },
    });
  } else if (sectionEl) {
    if (slideshowEl) {
      slideshowEl.style.opacity = '1';
      slideshowEl.style.pointerEvents = 'auto';
      slideshowEl.style.clipPath = 'none';
      slideshowEl.classList.remove('is-hidden-at-rest');
    }
    scrollTriggerInstance = ScrollTrigger.create({
      trigger: sectionEl,
      start: 'bottom top+=80',
      onEnter: () => onPastHeroChange?.(true),
      onLeaveBack: () => onPastHeroChange?.(false),
    });
  }

  function runEntrance() {
    refreshTitleMask();

    if (slideshowEl && !prefersReducedMotion()) {
      slideshowEl.style.opacity = '0';
      slideshowEl.style.pointerEvents = 'none';
    }

    if (IS_SCREENSHOT_MODE || prefersReducedMotion()) {
      sparkStage.setState({
        time: 1.4,
        entryScale: 1.0,
        entryRotDeg: 0.0,
        flipY: 0.0,
        apertureProgress: 0.0,
        portraitZoom: 0.0,
        bgParallax: 0.0,
        titleOpacity: 1.0,
        titleShiftNorm: 0.0,
      });
      return;
    }

    const animProxy = {
      scale: 1.0,
      rot: -14.0,
      flipY: 0.42,
      titleOpacity: 0.0,
      titleShift: 0.03,
    };
    sparkStage.setState({
      entryScale: 1.0,
      entryRotDeg: -14.0,
      flipY: 0.42,
      titleOpacity: 0.0,
      titleShiftNorm: 0.03,
    });

    introTl = gsap.timeline({
      onUpdate: () => {
        if (currentProgress > 0.01) return;
        sparkStage.setState({
          entryScale: animProxy.scale,
          entryRotDeg: animProxy.rot,
          flipY: animProxy.flipY,
          titleOpacity: animProxy.titleOpacity,
          titleShiftNorm: animProxy.titleShift,
        });
      },
    });

    introTl
      .to(animProxy, {
        scale: 0.92,
        rot: -14.0,
        duration: 0.05,
        ease: 'power2.in',
      })
      .to(animProxy, {
        scale: 1.0,
        rot: 0.0,
        flipY: 0.0,
        duration: 0.48,
        ease: 'expo.out',
      })
      .to(
        animProxy,
        {
          titleOpacity: 1.0,
          titleShift: 0.0,
          duration: 0.65,
          ease: 'expo.out',
        },
        0.05
      );

    if (!isTouchDevice) {
      gsap.ticker.add(onTick);
    }
  }

  const onResize = () => {
    sparkStage.resize();
    refreshTitleMask();
    sparkStage.renderOnce();
  };
  window.addEventListener('resize', onResize, { passive: true });
  ScrollTrigger.addEventListener('refresh', onResize);

  let pinResizeObserver = null;
  if (typeof ResizeObserver === 'function' && pinEl) {
    let lastObsW = 0;
    let lastObsH = 0;
    pinResizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(entry.contentRect.height);
      if (w > 0 && h > 0 && (w !== lastObsW || h !== lastObsH)) {
        lastObsW = w;
        lastObsH = h;
        onResize();
      }
    });
    pinResizeObserver.observe(pinEl);
  }

  return {
    ready: () => sparkStage.ready(),
    start() {
      sparkStage.resize();
      if (!prefersReducedMotion()) {
        applyScrubProgress(0);
      }
      runEntrance();
      sparkStage.renderOnce();
    },
    setDeterministicHero(timeSec = 1.4, scrub = 0.0) {
      sparkStage.resize();
      refreshTitleMask();
      sparkStage.setState({
        time: timeSec,
        entryScale: 1.0,
        entryRotDeg: 0.0,
        cursorX: 0.62,
        cursorY: 0.42,
        cursorHover: 0.35,
      });
      applyScrubProgress(scrub);
      sparkStage.renderOnce();
    },
    getScrollTrigger: () => scrollTriggerInstance,
    destroy() {
      document.body.classList.remove('has-hero-portal-underlay');
      gsap.ticker.remove(onTick);
      introTl?.kill();
      scrollTriggerInstance?.kill();
      io.disconnect();
      pinResizeObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      ScrollTrigger.removeEventListener('refresh', onResize);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      if (pinEl) {
        pinEl.removeEventListener('pointermove', onPointerMove);
        pinEl.removeEventListener('pointerleave', onPointerLeave);
      }
      sparkStage.destroy();
    },
  };
}
