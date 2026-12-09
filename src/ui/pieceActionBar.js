/**
 * Reusable Zero-Clutter Project Caption & Action Bar
 * Shows strictly: Project Title | Stack Tag + GitHub Source Link (no "Save" buttons)
 */

import { PRODUCTS_BY_ID } from '../data/catalog.js';

export function mountPieceActionBar(containerEl, productId, { onInspect = null } = {}) {
  if (!containerEl) {
    const noop = () => {};
    noop.setProductId = () => {};
    return noop;
  }
  let product = PRODUCTS_BY_ID[productId];
  if (!product) {
    const noop = () => {};
    noop.setProductId = () => {};
    return noop;
  }

  containerEl.classList.add('gs-piece-bar');

  const titleMarkup = onInspect
    ? `<button
        type="button"
        class="gs-piece-bar__title-btn"
        aria-label="Go to ${product.title} section"
      >
        <span class="gs-piece-bar__title">${product.title}</span>
      </button>`
    : `<a
        class="gs-piece-bar__title-btn"
        href="${product.outboundUrl}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open ${product.title} on GitHub"
      >
        <span class="gs-piece-bar__title">${product.title}</span>
      </a>`;

  containerEl.innerHTML = `
    ${titleMarkup}
    <div class="gs-piece-bar__right">
      <span class="gs-piece-bar__price">${product.priceFormatted}</span>
      <a
        class="gs-piece-bar__repo gs-pressable"
        href="${product.outboundUrl}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View ${product.title} source on GitHub"
      >GitHub ↗</a>
    </div>
  `;

  const titleBtn = containerEl.querySelector('.gs-piece-bar__title-btn');
  const titleSpan = containerEl.querySelector('.gs-piece-bar__title');
  const priceSpan = containerEl.querySelector('.gs-piece-bar__price');
  const repoLink = containerEl.querySelector('.gs-piece-bar__repo');

  const setProductId = (nextId) => {
    const nextProduct = PRODUCTS_BY_ID[nextId];
    if (!nextProduct || nextProduct.id === product.id) return;
    product = nextProduct;
    if (titleSpan) titleSpan.textContent = product.title;
    if (priceSpan) priceSpan.textContent = product.priceFormatted;
    if (titleBtn) {
      if (onInspect) {
        titleBtn.setAttribute('aria-label', `Go to ${product.title} section`);
      } else {
        titleBtn.setAttribute('href', product.outboundUrl);
        titleBtn.setAttribute('aria-label', `Open ${product.title} on GitHub`);
      }
    }
    if (repoLink) {
      repoLink.setAttribute('href', product.outboundUrl);
      repoLink.setAttribute('aria-label', `View ${product.title} source on GitHub`);
    }
  };

  const handleInspectClick = () => {
    if (typeof onInspect === 'function') {
      onInspect(product);
    }
  };

  if (onInspect) {
    titleBtn?.addEventListener('click', handleInspectClick);
  }

  const cleanup = () => {
    if (onInspect) {
      titleBtn?.removeEventListener('click', handleInspectClick);
    }
  };
  cleanup.setProductId = setProductId;
  return cleanup;
}
