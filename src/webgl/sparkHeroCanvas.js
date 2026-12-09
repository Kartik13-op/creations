/**
 * Act I Hero Canvas: Pastel Pink & Blue Painterly Sky + Persistent Frosted Glassy Disc (No Border)
 * Background glides with vertical parallax while the frosted disc stays anchored and title scrolls up.
 */

import {
  FULLSCREEN_VERT_GLSL,
  GLSL_OPTICAL_COMMON,
  createWebGL2Context,
  createProgram,
  getUniformLocations,
  createFullscreenVAO,
  drawFullscreenTriangle,
  createSolidTexture,
  loadImageDecoded,
  createTextureFromImage,
  resizeCanvasToDisplaySize,
  drawImageCover2D,
} from './glUtils.js';

const HERO_FRAG_GLSL = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform vec2 uResolution;
uniform float uDpr;
uniform float uTime;
uniform float uEntryScale;
uniform float uEntryRotRad;
uniform float uFlipY;
uniform float uAperture;
uniform float uDiscRadiusNorm;
uniform float uBlurSteps;
uniform float uPortraitZoom;
uniform float uBgParallax;
uniform float uHasPhotos;
uniform float uHasBg;

uniform sampler2D uTexBg;
uniform float uAspectBg;

uniform sampler2D uTexA;
uniform float uAspectA;
uniform vec2 uFocalA;
uniform float uCanvasAspect;

uniform sampler2D uTitleTex;
uniform float uHasTitle;
uniform float uTitleOpacity;
uniform float uTitleShiftNorm;

uniform vec2 uCursorFrag;
uniform float uCursorHover;

${GLSL_OPTICAL_COMMON}

const vec3 COL_INK = vec3(0.0431, 0.0510, 0.0706); // #0B0D12 crisp gallery ink

float sdCircle(vec2 p, float radius) {
  return length(p) - max(radius, 1e-4);
}

vec2 computeFocalCoverUV(vec2 topDownUv, float texAspect, float canvasAspect, vec2 focal) {
  float safeTex = max(texAspect, 1e-4);
  float safeCanvas = max(canvasAspect, 1e-4);
  vec2 scale = (safeCanvas > safeTex)
    ? vec2(1.0, safeTex / safeCanvas)
    : vec2(safeCanvas / safeTex, 1.0);
  vec2 minCenter = scale * 0.5;
  vec2 maxCenter = vec2(1.0) - scale * 0.5;
  vec2 clampedFocal = clamp(focal, minCenter, maxCenter);
  return (topDownUv - 0.5) * scale + clampedFocal;
}

vec3 samplePastelSky(vec2 topDownUv, float subtleOffset, float parallaxAmt) {
  if (uHasBg < 0.5) {
    float pGrad = clamp(topDownUv.y + parallaxAmt * 0.28, 0.0, 1.0);
    return mix(vec3(0.78, 0.88, 0.96), vec3(0.97, 0.84, 0.87), pGrad);
  }
  float scrollZoom = 0.86 - clamp(uPortraitZoom * 0.24, 0.0, 0.08);
  vec2 zoomedUv = (topDownUv - 0.5) * scrollZoom + 0.5;
  float verticalShift = mix(-0.042, 0.068, clamp(parallaxAmt, 0.0, 1.0));
  vec2 parallaxUv = zoomedUv + vec2(subtleOffset * 0.008, verticalShift + subtleOffset * 0.003);
  vec3 texCol = texture(
    uTexBg,
    computeFocalCoverUV(clamp(parallaxUv, 0.001, 0.999), uAspectBg, uCanvasAspect, vec2(0.50, 0.46))
  ).rgb;
  return mix(texCol, vec3(0.968, 0.975, 0.994), 0.14 + clamp(parallaxAmt, 0.0, 1.0) * 0.12);
}

void main() {
  vec2 topDownUv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 centerPx = 0.5 * uResolution;
  vec2 centered = gl_FragCoord.xy - centerPx;
  float minDim = min(uResolution.x, uResolution.y);
  float hypotDim = length(uResolution);

  // Stage 1 settles disc from 0.255 -> 0.205; Stage 2 flips & expands toward viewer to unwrap next section under it
  float baseRadius = minDim * clamp(uDiscRadiusNorm, 0.16, 0.30);
  float maxRadius = hypotDim * 1.45;
  float expandRadius = baseRadius * pow(max(maxRadius / max(baseRadius, 1.0), 1.0), uAperture) * max(uEntryScale, 0.05);

  vec2 fromCursor = gl_FragCoord.xy - uCursorFrag;
  float cursorDist = length(fromCursor);
  float cursorGlow = uCursorHover * exp(-(cursorDist * cursorDist) / max(pow(240.0 * uDpr, 2.0), 1.0));
  float skyDrift = sin(uTime * 0.22) * 0.35;

  vec3 col = samplePastelSky(topDownUv, skyDrift, uBgParallax);
  col = mix(col, vec3(1.0, 0.98, 0.99), cursorGlow * 0.08);

  float cRot = cos(-uEntryRotRad);
  float sRot = sin(-uEntryRotRad);
  vec2 rawP = mat2(cRot, -sRot, sRot, cRot) * centered;

  float apertureSettle = smoothstep(0.62, 0.92, uAperture);
  float cosFlip = mix(max(abs(cos(uFlipY)), 0.045), 1.0, apertureSettle);

  vec2 pDisc = vec2(rawP.x / cosFlip, rawP.y);
  float dDiscPx = sdCircle(pDisc, expandRadius) * cosFlip;

  float portalMask = smoothstep(2.0 * uDpr, -2.0 * uDpr, dDiscPx);
  float portalOpen = smoothstep(0.06, 0.58, uAperture);

  // Frosted disc remains crisp through Stage 2 reading zone, then turns into a clear glass portal opening
  float frostedWeight = portalMask * (1.0 - portalOpen);
  float rimGlow = exp(-pow(dDiscPx / max(22.0 * uDpr, 1.0), 2.0))
    * smoothstep(0.03, 0.16, uAperture)
    * (1.0 - smoothstep(0.84, 1.0, uAperture));

  if (frostedWeight > 0.002 || rimGlow > 0.004) {
    vec2 activeNorm = pDisc / max(expandRadius, 1.0);
    float rSq = clamp(dot(activeNorm, activeNorm), 0.0, 1.0);
    vec2 blurRadiusUv = vec2(26.0 * uDpr / max(uResolution.x, 1.0), 26.0 * uDpr / max(uResolution.y, 1.0));
    vec2 glassUv = topDownUv - activeNorm * (0.018 * rSq);

    vec3 glassAccum = vec3(0.0);
    const float GOLDEN_ANGLE = 2.39996323;
    float tapCount = clamp(uBlurSteps, 6.0, 16.0);
    for (int i = 0; i < 16; i++) {
      float fi = float(i);
      if (fi >= tapCount) break;
      float frac = sqrt((fi + 0.5) / tapCount);
      float theta = fi * GOLDEN_ANGLE;
      vec2 tapUv = clamp(glassUv + vec2(cos(theta), sin(theta)) * (frac * blurRadiusUv), 0.001, 0.999);
      glassAccum += samplePastelSky(tapUv, skyDrift, uBgParallax);
    }
    vec3 blurredSky = glassAccum / tapCount;
    float topLeftSpec = clamp(dot(normalize(vec2(-activeNorm.x, -activeNorm.y + 0.001)), normalize(vec2(-0.6, 0.8))), 0.0, 1.0);
    vec3 frostedGlassCol = mix(blurredSky, vec3(1.0), 0.29 + 0.10 * topLeftSpec);

    col = mix(col, frostedGlassCol, clamp(frostedWeight, 0.0, 1.0));
    col = mix(col, vec3(1.0), rimGlow * 0.65);
  }

  // -------------------------------------------------------------------------
  // Crisp High-Contrast Typography ('Kartik' / 'Pawar') scrolling UP off top edge
  // -------------------------------------------------------------------------
  if (uHasTitle > 0.5 && uTitleOpacity > 0.002) {
    vec2 shiftedUv = vec2(topDownUv.x, topDownUv.y + uTitleShiftNorm);
    float inBounds = step(0.0, shiftedUv.y) * step(shiftedUv.y, 1.0);
    float glyphAlpha = inBounds * texture(uTitleTex, clamp(shiftedUv, 0.0, 1.0)).a * uTitleOpacity;

    if (glyphAlpha > 0.002) {
      vec3 targetTextCol = COL_INK;
      col = mix(col, targetTextCol, clamp(glyphAlpha, 0.0, 1.0));
    }
  }

  // Premultiplied alpha cutout inside expanding disc (discard prevents iOS Safari glow bleed)
  float finalAlpha = clamp((1.0 - portalMask * portalOpen) + rimGlow * 0.72, 0.0, 1.0);
  if (finalAlpha <= 0.008) {
    discard;
  }
  vec3 safeCol = clamp(col, 0.0, 1.0);
  outColor = vec4(safeCol * finalAlpha, finalAlpha);
}
`;

const UNIFORM_NAMES = [
  'uResolution',
  'uDpr',
  'uTime',
  'uEntryScale',
  'uEntryRotRad',
  'uFlipY',
  'uAperture',
  'uDiscRadiusNorm',
  'uBlurSteps',
  'uPortraitZoom',
  'uBgParallax',
  'uHasPhotos',
  'uHasBg',
  'uTexBg',
  'uAspectBg',
  'uTexA',
  'uAspectA',
  'uFocalA',
  'uCanvasAspect',
  'uTitleTex',
  'uHasTitle',
  'uTitleOpacity',
  'uTitleShiftNorm',
  'uCursorFrag',
  'uCursorHover',
];

export function createSparkHeroCanvas(canvasEl, options = {}) {
  const {
    frameUrls = [],
    frameFocals = [],
    bgUrl = '',
    isScreenshotMode = false,
    reducedMotion = false,
  } = options;

  const isCoarseMobile =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const maxDpr = isScreenshotMode ? 1.5 : isCoarseMobile ? 1.25 : 1.75;
  const blurSteps = isCoarseMobile ? 8.0 : 16.0;

  const state = {
    time: 0,
    entryScale: 1.0,
    entryRotDeg: 0,
    flipY: 0,
    apertureProgress: 0,
    discRadiusNorm: 0.255,
    portraitZoom: 0,
    bgParallax: 0,
    titleOpacity: 1.0,
    titleShiftNorm: 0.0,
    cursorX: 0.5,
    cursorY: 0.5,
    cursorHover: 0,
  };

  let destroyed = false;
  let isReady = false;
  let metrics = resizeCanvasToDisplaySize(canvasEl, maxDpr);

  let gl = createWebGL2Context(canvasEl, {
    isScreenshotMode,
    alpha: true,
    premultipliedAlpha: true,
  });
  let fallbackCanvasEl = null;
  let ctx2d = !gl && canvasEl ? canvasEl.getContext('2d') : null;

  function ensureFallback2DContext() {
    if (ctx2d) return ctx2d;
    if (!canvasEl) return null;
    try {
      const direct2d = canvasEl.getContext('2d');
      if (direct2d) {
        ctx2d = direct2d;
        return ctx2d;
      }
    } catch {
      // Canvas bound to WebGL2
    }
    if (!fallbackCanvasEl && canvasEl.parentNode && typeof document !== 'undefined') {
      fallbackCanvasEl = document.createElement('canvas');
      fallbackCanvasEl.className = canvasEl.className;
      fallbackCanvasEl.setAttribute('aria-hidden', 'true');
      fallbackCanvasEl.style.pointerEvents = 'none';
      canvasEl.style.opacity = '0';
      canvasEl.parentNode.insertBefore(fallbackCanvasEl, canvasEl.nextSibling);
      ctx2d = fallbackCanvasEl.getContext('2d');
    }
    return ctx2d;
  }

  let program = null;
  let vao = null;
  let uniforms = null;
  let fallbackTex = null;
  let titleTex = null;
  let hasTitleMask = false;
  let titleMaskWidth = 0;
  let titleMaskHeight = 0;
  let titleDomRefs = { titleEl: null, wordLeftEl: null, wordRightEl: null };
  const loadedFrames = new Array(frameUrls.length).fill(null);
  let loadedBg = null;

  function cleanupWebGLResources(activateFallback = true) {
    if (!gl) return;
    try {
      for (const entry of loadedFrames) {
        if (entry && entry.texture) {
          gl.deleteTexture(entry.texture);
          entry.texture = null;
        }
      }
      if (loadedBg && loadedBg.texture) {
        gl.deleteTexture(loadedBg.texture);
        loadedBg.texture = null;
      }
      if (fallbackTex) {
        gl.deleteTexture(fallbackTex);
        fallbackTex = null;
      }
      if (titleTex) {
        gl.deleteTexture(titleTex);
        titleTex = null;
      }
      if (vao) {
        gl.deleteVertexArray(vao);
        vao = null;
      }
      if (program) {
        gl.deleteProgram(program);
        program = null;
      }
    } catch {
      // Ignore cleanup errors
    }
    gl = null;
    hasTitleMask = false;
    titleDomRefs.titleEl?.classList.remove('is-webgl-composited');
    if (activateFallback && !destroyed) {
      ensureFallback2DContext();
    }
  }

  const titleOffscreen = document.createElement('canvas');
  const titleCtx = titleOffscreen.getContext('2d');

  if (gl) {
    try {
      program = createProgram(gl, FULLSCREEN_VERT_GLSL, HERO_FRAG_GLSL, 'HeroGlassProgram');
      vao = createFullscreenVAO(gl);
      uniforms = getUniformLocations(gl, program, UNIFORM_NAMES);
      fallbackTex = createSolidTexture(gl, [247, 248, 250, 255]);

      titleTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, titleTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
    } catch (err) {
      console.warn('[sparkHeroCanvas] WebGL2 shader setup failed, falling back to 2D:', err);
      cleanupWebGLResources();
    }
  }

  function onWebGLContextLost(event) {
    event.preventDefault();
    cleanupWebGLResources();
    if (!destroyed) {
      renderCanvas2DFallback();
    }
  }

  if (canvasEl && typeof canvasEl.addEventListener === 'function') {
    canvasEl.addEventListener('webglcontextlost', onWebGLContextLost, false);
  }

  function rasterizeTitleMask(titleEl, wordLeftEl, wordRightEl) {
    if (titleEl && wordLeftEl && wordRightEl) {
      titleDomRefs = { titleEl, wordLeftEl, wordRightEl };
    }
    const tEl = titleEl || titleDomRefs.titleEl;
    const wlEl = wordLeftEl || titleDomRefs.wordLeftEl;
    const wrEl = wordRightEl || titleDomRefs.wordRightEl;

    if (!gl || !titleCtx || !canvasEl || !tEl || !wlEl || !wrEl) {
      hasTitleMask = false;
      return;
    }

    metrics = resizeCanvasToDisplaySize(canvasEl, maxDpr);
    const { width, height, dpr } = metrics;
    if (width <= 2 || height <= 2) return;

    titleOffscreen.width = width;
    titleOffscreen.height = height;
    titleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    titleCtx.clearRect(0, 0, metrics.cssWidth, metrics.cssHeight);

    const canvasRect = canvasEl.getBoundingClientRect();
    const words = [wlEl, wrEl];

    const savedTransforms = words.map((el) => el.style.transform);
    words.forEach((el) => {
      el.style.transform = 'none';
    });

    words.forEach((el) => {
      const cs = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const fontSizePx = parseFloat(cs.fontSize) || 120;
      const fontWeight = cs.fontWeight || '500';
      const fontFamily = cs.fontFamily || '"Google Sans", sans-serif';
      const letterSpacing = cs.letterSpacing || '-0.045em';

      titleCtx.font = `${fontWeight} ${fontSizePx}px ${fontFamily}`;
      if ('letterSpacing' in titleCtx) {
        titleCtx.letterSpacing = letterSpacing;
      }
      titleCtx.textBaseline = 'top';
      titleCtx.fillStyle = '#0B0D12';
      const relX = rect.left - canvasRect.left;
      const relY = rect.top - canvasRect.top;
      titleCtx.fillText(el.textContent.trim(), relX, relY);
    });

    words.forEach((el, idx) => {
      el.style.transform = savedTransforms[idx];
    });

    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.bindTexture(gl.TEXTURE_2D, titleTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, titleOffscreen);
    hasTitleMask = true;
    titleMaskWidth = width;
    titleMaskHeight = height;
    tEl.classList.add('is-webgl-composited');
  }

  const readyPromise = (async () => {
    const tasks = [];

    if (bgUrl) {
      tasks.push(
        loadImageDecoded(bgUrl)
          .then((img) => {
            if (destroyed) return;
            if (gl) {
              loadedBg = {
                ...createTextureFromImage(gl, img, { mipmaps: true }),
                img,
                url: bgUrl,
              };
            } else {
              const w = img.naturalWidth || img.width || 1;
              const h = img.naturalHeight || img.height || 1;
              loadedBg = { texture: null, width: w, height: h, aspect: w / Math.max(h, 1), img, url: bgUrl };
            }
          })
          .catch((err) => {
            console.warn('[sparkHeroCanvas] Failed preloading hero bg:', err);
          })
      );
    }

    frameUrls.forEach((url, idx) => {
      tasks.push(
        loadImageDecoded(url)
          .then((img) => {
            if (destroyed) return;
            const focalPair = Array.isArray(frameFocals[idx]) ? frameFocals[idx] : [0.5, 0.5];
            if (gl) {
              loadedFrames[idx] = {
                ...createTextureFromImage(gl, img, { mipmaps: true }),
                focalX: Number.isFinite(focalPair[0]) ? focalPair[0] : 0.5,
                focalY: Number.isFinite(focalPair[1]) ? focalPair[1] : 0.5,
                img,
                url,
              };
            } else {
              const w = img.naturalWidth || img.width || 1;
              const h = img.naturalHeight || img.height || 1;
              loadedFrames[idx] = {
                texture: null,
                width: w,
                height: h,
                aspect: w / Math.max(h, 1),
                focalX: Number.isFinite(focalPair[0]) ? focalPair[0] : 0.5,
                focalY: Number.isFinite(focalPair[1]) ? focalPair[1] : 0.5,
                img,
                url,
              };
            }
          })
          .catch((err) => {
            console.warn(`[sparkHeroCanvas] Failed preloading frame ${idx} (${url}):`, err);
          })
      );
    });

    await Promise.all(tasks);
    isReady = true;
    if (!destroyed && !isScreenshotMode) {
      renderOnce();
    }
  })();

  function resolveNormalizedCursor() {
    const nx = Number.isFinite(state.cursorX) ? state.cursorX : 0.5;
    const ny = Number.isFinite(state.cursorY) ? state.cursorY : 0.5;
    return {
      nx: Math.min(Math.max(nx, 0), 1),
      ny: Math.min(Math.max(ny, 0), 1),
    };
  }

  function renderCanvas2DFallback() {
    const activeCtx2d = ensureFallback2DContext();
    const targetCanvas = fallbackCanvasEl || canvasEl;
    if (!activeCtx2d || !targetCanvas) return;
    metrics = resizeCanvasToDisplaySize(targetCanvas, maxDpr);
    const w = metrics.width;
    const h = metrics.height;

    activeCtx2d.save();
    if (loadedBg?.img) {
      const parallaxShiftY = -h * 0.05 * Math.min(Math.max(state.bgParallax, 0), 1);
      activeCtx2d.save();
      activeCtx2d.translate(0, parallaxShiftY);
      drawImageCover2D(activeCtx2d, loadedBg.img, w, h * 1.12);
      activeCtx2d.restore();
    } else {
      const grad = activeCtx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#C7DDF0');
      grad.addColorStop(1, '#F5D5DD');
      activeCtx2d.fillStyle = grad;
      activeCtx2d.fillRect(0, 0, w, h);
    }

    const aperture = Math.min(Math.max(state.apertureProgress, 0), 1);
    const minD = Math.min(w, h);
    const maxD = Math.hypot(w, h) * 1.45;
    const baseR = minD * (state.discRadiusNorm || 0.255);
    const expandR = baseR * Math.pow(Math.max(maxD / Math.max(baseR, 1), 1), aperture);
    const cosFlip = Math.max(Math.abs(Math.cos(state.flipY)), 0.05);
    const portalOpen = Math.min(1, Math.max(0, (aperture - 0.06) / 0.52));

    if (portalOpen > 0.01) {
      activeCtx2d.save();
      activeCtx2d.globalCompositeOperation = 'destination-out';
      activeCtx2d.translate(w * 0.5, h * 0.5);
      activeCtx2d.scale(cosFlip, 1);
      activeCtx2d.beginPath();
      activeCtx2d.arc(0, 0, expandR, 0, Math.PI * 2);
      activeCtx2d.fillStyle = `rgba(0, 0, 0, ${portalOpen.toFixed(3)})`;
      activeCtx2d.fill();
      activeCtx2d.restore();
    }

    const discFade = 1 - portalOpen;
    if (discFade > 0.01) {
      activeCtx2d.save();
      activeCtx2d.translate(w * 0.5, h * 0.5);
      activeCtx2d.scale(cosFlip, 1);
      activeCtx2d.beginPath();
      activeCtx2d.arc(0, 0, expandR, 0, Math.PI * 2);
      activeCtx2d.fillStyle = `rgba(255, 255, 255, ${(0.56 * discFade).toFixed(3)})`;
      activeCtx2d.fill();
      activeCtx2d.restore();
    }

    activeCtx2d.restore();
  }

  function resize() {
    if (destroyed) return metrics;
    metrics = resizeCanvasToDisplaySize(fallbackCanvasEl || canvasEl, maxDpr);
    return metrics;
  }

  function setState(partial = {}) {
    if (!partial || typeof partial !== 'object') return;
    if (partial.time !== undefined) state.time = Number(partial.time) || 0;
    if (partial.entryScale !== undefined) state.entryScale = Number(partial.entryScale);
    if (partial.entryRotDeg !== undefined) {
      state.entryRotDeg = Number(partial.entryRotDeg) || 0;
    } else if (partial.entryRotRad !== undefined) {
      state.entryRotDeg = ((Number(partial.entryRotRad) || 0) * 180) / Math.PI;
    }
    if (partial.flipY !== undefined) state.flipY = Number(partial.flipY) || 0;
    if (partial.apertureProgress !== undefined) {
      state.apertureProgress = Math.min(Math.max(Number(partial.apertureProgress) || 0, 0), 1);
    }
    if (partial.discRadiusNorm !== undefined) {
      state.discRadiusNorm = Math.min(Math.max(Number(partial.discRadiusNorm) || 0.255, 0.14), 0.35);
    }
    if (partial.portraitZoom !== undefined) {
      state.portraitZoom = Math.min(Math.max(Number(partial.portraitZoom) || 0, 0), 0.35);
    }
    if (partial.bgParallax !== undefined) {
      state.bgParallax = Math.min(Math.max(Number(partial.bgParallax) || 0, 0), 1);
    }
    if (partial.titleOpacity !== undefined) {
      state.titleOpacity = Math.min(Math.max(Number(partial.titleOpacity), 0), 1);
    }
    if (partial.titleShiftNorm !== undefined) {
      state.titleShiftNorm = Number(partial.titleShiftNorm) || 0;
    }
    if (partial.cursorX !== undefined) state.cursorX = Number(partial.cursorX);
    if (partial.cursorY !== undefined) state.cursorY = Number(partial.cursorY);
    if (partial.cursorHover !== undefined) {
      state.cursorHover = Math.min(Math.max(Number(partial.cursorHover) || 0, 0), 1);
    }
  }

  function getState() {
    return { ...state };
  }

  function renderOnce() {
    if (destroyed) return;
    if (isScreenshotMode && !isReady) return;

    metrics = resizeCanvasToDisplaySize(canvasEl, maxDpr);

    if (
      gl &&
      titleDomRefs.titleEl &&
      (metrics.width !== titleMaskWidth || metrics.height !== titleMaskHeight)
    ) {
      rasterizeTitleMask();
    }

    if (!gl) {
      renderCanvas2DFallback();
      return;
    }

    const { width, height, dpr, aspect } = metrics;
    const { nx, ny } = resolveNormalizedCursor();
    const cursorFragX = nx * width;
    const cursorFragY = (1.0 - ny) * height;
    const entryRotRad = (state.entryRotDeg * Math.PI) / 180;

    const frameA = loadedFrames[0];
    const effectiveHover = reducedMotion ? 0 : state.cursorHover;

    gl.viewport(0, 0, width, height);
    gl.clearColor(0.0, 0.0, 0.0, 0.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);

    gl.uniform2f(uniforms.uResolution, width, height);
    gl.uniform1f(uniforms.uDpr, dpr);
    gl.uniform1f(uniforms.uTime, state.time);
    gl.uniform1f(uniforms.uEntryScale, state.entryScale);
    gl.uniform1f(uniforms.uEntryRotRad, entryRotRad);
    gl.uniform1f(uniforms.uFlipY, state.flipY);
    gl.uniform1f(uniforms.uAperture, state.apertureProgress);
    gl.uniform1f(uniforms.uDiscRadiusNorm, state.discRadiusNorm);
    gl.uniform1f(uniforms.uBlurSteps, blurSteps);
    gl.uniform1f(uniforms.uPortraitZoom, state.portraitZoom);
    gl.uniform1f(uniforms.uBgParallax, state.bgParallax);
    gl.uniform1f(uniforms.uHasPhotos, frameA ? 1.0 : 0.0);
    gl.uniform1f(uniforms.uHasBg, loadedBg ? 1.0 : 0.0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, loadedBg ? loadedBg.texture : fallbackTex);
    gl.uniform1i(uniforms.uTexBg, 1);
    gl.uniform1f(uniforms.uAspectBg, loadedBg ? loadedBg.aspect : aspect);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, frameA ? frameA.texture : fallbackTex);
    gl.uniform1i(uniforms.uTexA, 0);
    gl.uniform1f(uniforms.uAspectA, frameA ? frameA.aspect : aspect);
    gl.uniform2f(uniforms.uFocalA, frameA ? frameA.focalX : 0.5, frameA ? frameA.focalY : 0.5);

    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, hasTitleMask ? titleTex : fallbackTex);
    gl.uniform1i(uniforms.uTitleTex, 2);
    gl.uniform1f(uniforms.uHasTitle, hasTitleMask ? 1.0 : 0.0);
    gl.uniform1f(uniforms.uTitleOpacity, state.titleOpacity);
    gl.uniform1f(uniforms.uTitleShiftNorm, state.titleShiftNorm);

    gl.uniform1f(uniforms.uCanvasAspect, aspect);
    gl.uniform2f(uniforms.uCursorFrag, cursorFragX, cursorFragY);
    gl.uniform1f(uniforms.uCursorHover, effectiveHover);

    drawFullscreenTriangle(gl, vao);
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    if (canvasEl && typeof canvasEl.removeEventListener === 'function') {
      canvasEl.removeEventListener('webglcontextlost', onWebGLContextLost, false);
      canvasEl.style.opacity = '';
    }
    cleanupWebGLResources(false);
    loadedFrames.fill(null);
    loadedBg = null;
    if (fallbackCanvasEl && fallbackCanvasEl.parentNode) {
      fallbackCanvasEl.parentNode.removeChild(fallbackCanvasEl);
      fallbackCanvasEl = null;
    }
  }

  return {
    ready: () => readyPromise,
    resize,
    syncTitleOverlay: rasterizeTitleMask,
    setState,
    getState,
    renderOnce,
    destroy,
  };
}
