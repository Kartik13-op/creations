/**
 * Connect Section (#section-connect)
 * Oversized pink-blue painterly sky container housing contact links, social SVGs, and footer.
 */

import { CONNECT_WATERCOLOR_BG } from '../data/catalog.js';

const GITHUB_URL = 'https://github.com/Kartik13-op';
const YOUTUBE_URL = 'https://www.youtube.com/@Kartik13-op';
const INSTAGRAM_URL = 'https://www.instagram.com/kartik13.op/';
const EMAIL_ADDRESS = 'prokartik1306@gmail.com';

const GITHUB_SVG = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/>
  </svg>
`;

const YOUTUBE_SVG = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="2.5" y="5" width="19" height="14" rx="4" />
    <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
  </svg>
`;

const INSTAGRAM_SVG = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
`;

export function initConnectSection({ onNavigateToSection } = {}) {
  const sectionEl = document.getElementById('section-connect');
  const backdropEl = document.getElementById('connect-card-backdrop');
  const mountEl = document.getElementById('connect-inner-mount');

  if (!sectionEl || !mountEl) {
    return {
      getSectionElement: () => null,
      destroy: () => {},
    };
  }

  if (backdropEl) {
    backdropEl.innerHTML = `
      <img
        class="connect-card__bg-img"
        src="${CONNECT_WATERCOLOR_BG}"
        alt=""
        decoding="async"
      />
      <div class="connect-card__wash"></div>
    `;
  }

  mountEl.innerHTML = `
    <div class="act-connect__left">
      <span class="act-connect__kicker">CONNECT</span>
      <h2 class="act-connect__heading">Built to solve real problems &amp; test wild ideas.</h2>
      <p class="act-connect__sub">
        Open to interesting collaborations, fast desktop utilities, PyTorch world modeling, and efficient AI engineering.
      </p>
    </div>

    <div class="act-connect__list">
      <div class="act-connect__row">
        <span class="act-connect__row-label">SOCIALS</span>
        <span class="act-connect__row-value">@Kartik13-op</span>
        <div class="act-connect__row-actions">
          <a
            href="${GITHUB_URL}"
            target="_blank"
            rel="noopener noreferrer"
            class="act-connect__social-btn gs-pressable"
            aria-label="GitHub profile"
          >
            ${GITHUB_SVG}
            <span>GitHub</span>
          </a>
          <a
            href="${YOUTUBE_URL}"
            target="_blank"
            rel="noopener noreferrer"
            class="act-connect__social-btn gs-pressable"
            aria-label="YouTube channel"
          >
            ${YOUTUBE_SVG}
            <span>YouTube</span>
          </a>
          <a
            href="${INSTAGRAM_URL}"
            target="_blank"
            rel="noopener noreferrer"
            class="act-connect__social-btn gs-pressable"
            aria-label="Instagram profile"
          >
            ${INSTAGRAM_SVG}
            <span>Instagram</span>
          </a>
        </div>
      </div>

      <div class="act-connect__row">
        <span class="act-connect__row-label">EMAIL</span>
        <span class="act-connect__row-value">${EMAIL_ADDRESS}</span>
        <div class="act-connect__row-actions">
          <button
            type="button"
            class="act-connect__copy-btn gs-pressable"
            id="connect-copy-email-btn"
          >
            Copy
          </button>
          <a
            href="mailto:${EMAIL_ADDRESS}"
            class="act-connect__action-link gs-pressable"
          >
            Write ↗
          </a>
        </div>
      </div>

      <div class="act-connect__row">
        <span class="act-connect__row-label">NAVIGATE</span>
        <span class="act-connect__row-value">Highlights · Systems · All Repositories</span>
        <div class="act-connect__row-actions">
          <button
            type="button"
            class="act-connect__jump-btn gs-pressable"
            data-jump-target="#piece-sweatshirt"
          >
            World Model
          </button>
          <button
            type="button"
            class="act-connect__jump-btn gs-pressable"
            data-jump-target="#section-touchkeys"
          >
            Systems
          </button>
          <button
            type="button"
            class="act-connect__jump-btn gs-pressable"
            data-jump-target="#act-5"
          >
            All Repos
          </button>
        </div>
      </div>
    </div>
  `;

  const copyBtn = document.getElementById('connect-copy-email-btn');
  let copyTimer = 0;
  copyBtn?.addEventListener('click', async () => {
    window.clearTimeout(copyTimer);
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      }
      copyBtn.textContent = 'Copied';
      copyBtn.classList.add('is-copied');
    } catch {
      copyBtn.textContent = EMAIL_ADDRESS;
    }
    copyTimer = window.setTimeout(() => {
      copyBtn.textContent = 'Copy';
      copyBtn.classList.remove('is-copied');
    }, 1800);
  });

  const jumpButtons = Array.from(mountEl.querySelectorAll('[data-jump-target]'));
  jumpButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-jump-target');
      if (target) onNavigateToSection?.(target);
    });
  });

  return {
    getSectionElement: () => sectionEl,
    setDeterministic() {},
    destroy() {
      window.clearTimeout(copyTimer);
    },
  };
}
