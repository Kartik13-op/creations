/**
 * Minimal Frosted Glass Ring Threshold (#act-mono-spark)
 * Unpinned sculptural white-surface interlude placed cleanly above All Repositories (#act-5).
 * Replaces monochrome ASCII aesthetic with crisp concentric rings & horizon hairlines on #FFFFFF.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

export function initMonochromeSparkInterlude() {
  const sectionEl = document.getElementById('act-mono-spark');
  const canvasEl = document.getElementById('mono-spark-canvas');

  if (!sectionEl || !canvasEl) {
    return {
      getSectionElement: () => null,
      getScrollTrigger: () => null,
      setDeterministic: () => {},
      destroy: () => {},
    };
  }

  let currentProgress = 0.55;
  let isVisible = false;
  let st = null;
  const startClock = performance.now();

  function renderFrame(progress, timeSec) {
    const rect = canvasEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const isCoarseMobile = window.matchMedia?.('(hover: none) and (pointer: coarse)')?.matches;
    const dpr = Math.min(window.devicePixelRatio || 1, IS_SCREENSHOT_MODE ? 1.5 : isCoarseMobile ? 1.25 : 1.75);
    const bw = Math.max(1, Math.round(rect.width * dpr));
    const bh = Math.max(1, Math.round(rect.height * dpr));
    if (canvasEl.width !== bw || canvasEl.height !== bh) {
      canvasEl.width = bw;
      canvasEl.height = bh;
    }

    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;
    const cx = w * 0.5;
    const cy = h * 0.5;

    const p = clamp01(progress);
    const settle = smoothRange(p, 0.08, 0.68);
    const wingDraw = smoothRange(p, 0.05, 0.55);
    const breath = prefersReducedMotion() ? 0 : Math.sin(timeSec * 1.1) * 0.025;

    // 1. Crisp #FFFFFF surface
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    const baseR = Math.min(82, Math.max(54, w * 0.062)) * (1 + breath * 0.5);

    // 2. Soft pastel radial bloom behind central orbital disc
    const bloom = ctx.createRadialGradient(cx, cy, baseR * 0.15, cx, cy, baseR * 2.2);
    bloom.addColorStop(0, 'rgba(219, 234, 254, 0.65)');
    bloom.addColorStop(0.5, 'rgba(252, 231, 243, 0.35)');
    bloom.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR * 2.2, 0, Math.PI * 2);
    ctx.fill();

    // 3. Whisper-thin horizontal hairline wings on pure white
    const padX = Math.min(36, Math.max(16, w * 0.025));
    const innerX = baseR + 48;
    const maxWingLen = Math.max(0, cx - padX - innerX);
    const curWingLen = maxWingLen * wingDraw;
    if (curWingLen > 4) {
      ctx.strokeStyle = 'rgba(11, 13, 18, 0.10)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - innerX, Math.round(cy) + 0.5);
      ctx.lineTo(cx - innerX - curWingLen, Math.round(cy) + 0.5);
      ctx.moveTo(cx + innerX, Math.round(cy) + 0.5);
      ctx.lineTo(cx + innerX + curWingLen, Math.round(cy) + 0.5);
      ctx.stroke();
    }

    // 4. Clean tilted orbital rings & frosted inner core
    const rings = [
      { rx: baseR * 1.05, ry: baseR * (0.45 + 0.55 * settle), rot: -0.22 * (1 - settle), alpha: 0.16 },
      { rx: baseR * 0.72, ry: baseR * 0.72, rot: 0, alpha: 0.28 },
    ];
    rings.forEach((ring) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ring.rot + (prefersReducedMotion() ? 0 : Math.sin(timeSec * 0.6) * 0.04));
      ctx.strokeStyle = `rgba(11, 13, 18, ${ring.alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Crisp central solid disc dot
    ctx.fillStyle = '#0B0D12';
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5 * (0.7 + 0.3 * settle), 0, Math.PI * 2);
    ctx.fill();
  }

  function onTick() {
    if (!isVisible || IS_SCREENSHOT_MODE || prefersReducedMotion()) return;
    renderFrame(currentProgress, (performance.now() - startClock) * 0.001);
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          renderFrame(currentProgress, IS_SCREENSHOT_MODE ? 1.6 : (performance.now() - startClock) * 0.001);
        }
      });
    },
    { threshold: 0.01 }
  );
  io.observe(sectionEl);

  const isTouchDevice = window.matchMedia?.('(hover: none)')?.matches;

  if (!prefersReducedMotion()) {
    st = ScrollTrigger.create({
      trigger: sectionEl,
      start: 'top 95%',
      end: 'bottom 10%',
      scrub: IS_SCREENSHOT_MODE ? false : isTouchDevice ? true : 0.3,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        currentProgress = self.progress;
        renderFrame(currentProgress, IS_SCREENSHOT_MODE ? 1.6 : (performance.now() - startClock) * 0.001);
      },
    });
    if (!IS_SCREENSHOT_MODE && !isTouchDevice) {
      gsap.ticker.add(onTick);
    }
  } else {
    renderFrame(0.65, 0);
  }

  const onResize = () => {
    renderFrame(currentProgress, IS_SCREENSHOT_MODE ? 1.6 : (performance.now() - startClock) * 0.001);
  };
  window.addEventListener('resize', onResize, { passive: true });

  renderFrame(0.55, 1.6);

  return {
    getSectionElement: () => sectionEl,
    getScrollTrigger: () => st,
    setDeterministic(scrub = 0.55) {
      currentProgress = scrub;
      renderFrame(scrub, 1.6);
    },
    destroy() {
      gsap.ticker.remove(onTick);
      st?.kill();
      io.disconnect();
      window.removeEventListener('resize', onResize);
    },
  };
}
