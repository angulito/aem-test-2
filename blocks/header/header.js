import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/*
 * Header — template-slotted replica of the source navbar (stardust/prototypes/index-proposed.html).
 * The /nav document has three sections: brand link, nav list, tools (Subscribe CTA).
 * A top-level item whose sub-list holds sub-lists is a hover mega menu (columns + promo card);
 * any other sub-list is a hover dropdown. Hamburger toggles the menu below 992px.
 * Authored nodes are moved into the template, never rebuilt (EW1); the chrome documents are
 * edited as their own pages, so the decorated header hosts no editor.
 */

const isDesktop = window.matchMedia('(width >= 992px)');

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Builds a decorative inline SVG (aria-hidden) from path specs.
 * @param {string} viewBox the viewBox
 * @param {Array<Object>} shapes [{ tag, attrs }]
 * @param {Object} [rootAttrs] extra attributes for the svg element
 * @returns {SVGElement}
 */
function svg(viewBox, shapes, rootAttrs = {}) {
  const el = document.createElementNS(SVG_NS, 'svg');
  el.setAttribute('viewBox', viewBox);
  el.setAttribute('width', '100%');
  el.setAttribute('height', '100%');
  el.setAttribute('aria-hidden', 'true');
  Object.entries(rootAttrs).forEach(([k, v]) => el.setAttribute(k, v));
  shapes.forEach(({ tag, attrs }) => {
    const s = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
    el.append(s);
  });
  return el;
}

const stroke = {
  stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
};

function caret() {
  const span = document.createElement('span');
  span.className = 'site-nav-caret';
  span.append(svg('0 0 16 16', [{ tag: 'path', attrs: { d: 'M4 6L8 10L12 6', ...stroke } }], { fill: 'none' }));
  return span;
}

function arrow() {
  const span = document.createElement('span');
  span.className = 'mega-card-arrow';
  const d = 'M2 8H14.5M14.5 8L8.5 2M14.5 8L8.5 14';
  span.append(svg('0 0 16 16', [{
    tag: 'path',
    attrs: {
      d, stroke: 'currentColor', 'stroke-width': '2', 'stroke-linejoin': 'round',
    },
  }], { fill: 'none' }));
  return span;
}

function hamburgerIcon() {
  const span = document.createElement('span');
  span.className = 'site-header-toggle-icon';
  const line = (y) => ({
    tag: 'line',
    attrs: {
      x1: '1', y1: y, x2: '23', y2: y, stroke: 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'square',
    },
  });
  span.append(svg('0 0 24 24', [line('12'), line('5'), line('19')], { fill: 'none' }));
  return span;
}

/**
 * The label nodes of a list item (everything but its sub-list); a lone wrapping <p>
 * (the delivered shape of `<li>label<ul>`) is unwrapped.
 * @param {Element} li the list item
 * @returns {Node[]}
 */
function labelNodes(li) {
  const nodes = [...li.childNodes].filter((n) => n.nodeName !== 'UL'
    && !(n.nodeType === Node.TEXT_NODE && !n.textContent.trim()));
  if (nodes.length === 1 && nodes[0].nodeName === 'P') return [...nodes[0].childNodes];
  return nodes;
}

/** Wraps the given nodes in a new element. */
function wrap(tag, className, nodes) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.append(...nodes);
  return el;
}

/** Unwraps a lone <p> inside a list item (DA delivers `li > p`). */
function unwrapParagraphs(li) {
  li.querySelectorAll(':scope > p').forEach((p) => {
    if (li.children.length === 1) p.replaceWith(...p.childNodes);
  });
}

function buildBrand(section) {
  const link = section?.querySelector('a');
  if (!link) return null;
  link.className = 'brand';
  const icon = link.querySelector('.icon');
  const text = [...link.childNodes].filter((n) => n !== icon);
  if (icon) {
    icon.classList.add('brand-icon');
    const img = icon.querySelector('img');
    if (img) img.loading = 'eager';
  }
  link.append(wrap('div', 'brand-name', text));
  return link;
}

/** Leaf link of a mega column: icon + title + description. */
function buildMegaLink(li) {
  unwrapParagraphs(li);
  const link = li.querySelector('a');
  if (!link) return;
  const icon = [...li.querySelectorAll('.icon')].find((i) => !link.contains(i))
    || link.querySelector('.icon');
  const titleNodes = [...link.childNodes].filter((n) => n !== icon);
  const desc = [...li.childNodes].filter((n) => n !== link && n !== icon);
  link.className = 'mega-link';
  const iconWrap = document.createElement('span');
  iconWrap.className = 'mega-icon';
  if (icon) iconWrap.append(icon);
  const title = wrap('span', 'mega-title', [wrap('strong', '', titleNodes)]);
  const text = wrap('span', '', [title, wrap('span', 'mega-desc', desc)]);
  link.replaceChildren(iconWrap, text);
  li.replaceChildren(link);
}

/** Promo card of the mega menu: title, text and the CTA link (unwrapped into the card). */
function buildMegaPromo(li) {
  li.className = 'mega-promo';
  const cta = li.querySelector('a');
  const card = document.createElement('a');
  card.className = 'mega-card';
  if (cta) card.href = cta.href;
  const paras = [...li.querySelectorAll(':scope > p')].filter((p) => !p.contains(cta));
  const [titleP, ...textPs] = paras;
  if (titleP) card.append(wrap('span', 'mega-card-title', [...titleP.childNodes]));
  textPs.forEach((p) => {
    p.className = 'mega-card-text';
    card.append(p);
  });
  if (cta) {
    const label = wrap('span', '', [...cta.childNodes]);
    card.append(wrap('span', 'mega-card-cta', [label, arrow()]));
  }
  li.replaceChildren(card);
}

function buildMega(sub) {
  const mega = document.createElement('div');
  mega.className = 'mega';
  sub.className = 'mega-grid';
  [...sub.children].forEach((col) => {
    const list = col.querySelector(':scope > ul');
    if (list) {
      const heading = wrap('h3', 'mega-heading', labelNodes(col));
      list.querySelectorAll(':scope > li').forEach(buildMegaLink);
      col.replaceChildren(heading, list);
    } else {
      buildMegaPromo(col);
    }
  });
  mega.append(sub);
  return mega;
}

function buildDropdown(sub) {
  const drop = document.createElement('div');
  drop.className = 'dropdown';
  sub.querySelectorAll(':scope > li').forEach((li) => {
    unwrapParagraphs(li);
    const link = li.querySelector('a');
    if (!link) return;
    link.className = 'dropdown-link';
    link.replaceChildren(wrap('div', 'btn-label', [...link.childNodes]));
  });
  drop.append(sub);
  return drop;
}

function buildNavItem(li) {
  li.className = 'site-nav-item';
  const sub = li.querySelector(':scope > ul');
  if (!sub) {
    unwrapParagraphs(li);
    const link = li.querySelector('a');
    if (link) {
      link.className = 'site-nav-link';
      link.replaceChildren(wrap('div', '', [...link.childNodes]));
    }
    return;
  }
  const isMega = !!sub.querySelector(':scope > li > ul');
  const trigger = document.createElement(isMega ? 'a' : 'div');
  trigger.className = 'site-nav-link';
  trigger.tabIndex = 0;
  trigger.append(wrap('div', '', labelNodes(li)), caret());
  li.classList.add(isMega ? 'site-nav-item-mega' : 'site-nav-item-dropdown');
  li.replaceChildren(trigger, isMega ? buildMega(sub) : buildDropdown(sub));
}

function setMenu(toggle, menu, open) {
  menu.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')];
  const [brandSection, navSection, toolsSection] = sections;

  const bar = document.createElement('div');
  bar.className = 'site-header-bar';

  const brand = buildBrand(brandSection);
  if (brand) bar.append(brand);

  const menu = document.createElement('nav');
  menu.className = 'site-nav';
  menu.id = 'nav-menu';
  menu.setAttribute('aria-label', 'Main navigation');
  const list = navSection?.querySelector('ul');
  if (list) {
    list.className = 'site-nav-list';
    [...list.children].forEach(buildNavItem);
    menu.append(list);
  }
  bar.append(menu);

  const actions = document.createElement('div');
  actions.className = 'site-header-actions';
  toolsSection?.querySelectorAll('a').forEach((a) => actions.append(a.closest('p') || a));
  bar.append(actions);

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'site-header-toggle';
  toggle.id = 'nav-toggle';
  toggle.setAttribute('aria-label', 'Toggle navigation');
  toggle.setAttribute('aria-controls', 'nav-menu');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.append(hamburgerIcon());
  toggle.addEventListener('click', () => setMenu(toggle, menu, !menu.classList.contains('is-open')));
  bar.append(toggle);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(toggle, menu, false);
      toggle.focus();
    }
  });
  isDesktop.addEventListener('change', () => setMenu(toggle, menu, false));

  const container = wrap('div', 'container', [bar]);
  const siteHeader = wrap('div', 'site-header', [container]);

  const main = document.querySelector('main');
  if (main && !main.id) main.id = 'main-content';
  const skip = document.createElement('a');
  skip.className = 'skip-link';
  skip.href = `#${main?.id || 'main-content'}`;
  skip.textContent = 'Skip to main content';

  block.replaceChildren(skip, siteHeader);
}
