import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/*
 * Footer — template-slotted replica of the source footer (black band: brand + social icons,
 * then one link column per section). The /footer document: section 1 = brand link + social
 * list (icon links titled with the network name), sections 2..n = heading + link list.
 * Authored nodes are moved into the template, never rebuilt (EW1).
 */

function wrap(tag, className, nodes) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.append(...nodes);
  return el;
}

function buildBrandColumn(section) {
  const col = document.createElement('div');
  col.className = 'site-footer-brand';
  const social = section.querySelector('ul');
  const link = [...section.querySelectorAll('a')].find((a) => !social?.contains(a));
  if (link) {
    link.className = 'brand brand-footer';
    const icon = link.querySelector('.icon');
    if (icon) icon.classList.add('brand-icon');
    const text = [...link.childNodes].filter((n) => n !== icon);
    link.append(wrap('div', 'brand-name', text));
    col.append(link);
  }
  if (social) {
    social.className = 'social';
    social.setAttribute('aria-label', 'Social media links');
    social.querySelectorAll('a').forEach((a) => {
      a.className = 'social-link';
      const label = a.title || a.textContent.trim();
      if (label) a.setAttribute('aria-label', label);
      const icon = a.querySelector('.icon');
      if (icon) icon.classList.add('social-icon');
      const p = a.closest('li > p');
      if (p) p.replaceWith(a);
    });
    col.append(social);
  }
  return col;
}

function buildLinkColumn(section) {
  const heading = section.querySelector('h1, h2, h3, h4, h5, h6');
  const list = section.querySelector('ul');
  if (!heading && !list) return null;
  const nav = document.createElement('nav');
  if (heading) {
    heading.classList.add('site-footer-heading');
    nav.setAttribute('aria-label', `${heading.textContent.trim()} links`);
    nav.append(heading);
  }
  if (list) {
    list.querySelectorAll('a').forEach((a) => {
      a.className = 'site-footer-link';
      a.replaceChildren(wrap('div', '', [...a.childNodes]));
      const p = a.closest('li > p');
      if (p) p.replaceWith(a);
    });
    nav.append(list);
  }
  return nav;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')]
    .filter((s) => s.querySelector('a, h1, h2, h3, h4, h5, h6, ul'));
  const grid = document.createElement('div');
  grid.className = 'container site-footer-grid';
  sections.forEach((section, i) => {
    const col = i === 0 ? buildBrandColumn(section) : buildLinkColumn(section);
    if (col) grid.append(col);
  });

  block.replaceChildren(wrap('div', 'site-footer', [grid]));
}
