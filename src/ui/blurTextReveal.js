/**
 * Per-Letter Blur + Fade Reveal Engine
 * Splits target headings into non-breaking word spans and staggered character spans
 * so letters fade in smoothly from blur when entering the viewport.
 */

import { IS_SCREENSHOT_MODE, prefersReducedMotion } from '../state/store.js';

export function splitElementIntoBlurChars(el) {
  if (!el || el.dataset.blurSplit === '1') return;
  const rawText = (el.textContent || '').replace(/\s+/g, ' ').trim();
  if (!rawText) return;

  el.dataset.blurSplit = '1';
  el.setAttribute('aria-label', rawText);
  el.classList.add('gs-blur-text');

  if (IS_SCREENSHOT_MODE || prefersReducedMotion()) {
    el.classList.add('is-revealed');
    return;
  }

  const fragment = document.createDocumentFragment();
  const tokens = rawText.split(' ');
  let charIdx = 0;

  tokens.forEach((word, wordIdx) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'gs-blur-word';
    wordSpan.setAttribute('aria-hidden', 'true');

    for (const ch of Array.from(word)) {
      const charSpan = document.createElement('span');
      charSpan.className = 'gs-blur-char';
      charSpan.textContent = ch;
      charSpan.style.setProperty('--char-i', String(Math.min(charIdx, 30)));
      wordSpan.appendChild(charSpan);
      charIdx += 1;
    }

    fragment.appendChild(wordSpan);
    if (wordIdx < tokens.length - 1) {
      fragment.appendChild(document.createTextNode(' '));
      charIdx += 1;
    }
  });

  el.textContent = '';
  el.appendChild(fragment);
}

export function initBlurTextReveals(selectors = [
  '.chapter-gate__word',
  '.piece-sweatshirt__headline',
  '.solve-info__title',
  '.side-quests__heading',
  '.act-spread__heading',
  '.act-catalog__heading',
  '.act-connect__heading',
]) {
  const targets = new Set();
  selectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => targets.add(el));
  });

  targets.forEach((el) => splitElementIntoBlurChars(el));

  if (IS_SCREENSHOT_MODE || prefersReducedMotion()) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -4% 0px' }
  );

  targets.forEach((el) => {
    io.observe(el);
  });

  return () => io.disconnect();
}
