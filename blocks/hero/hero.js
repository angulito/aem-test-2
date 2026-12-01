/**
 * hero — lead band: headline, lede and CTAs beside a 2-up image mosaic.
 *
 * Schema: stardust/eds-schema/index.json (hero = prototype `header.hero`; template-slotted).
 * Authoring (one row, cells in any shape — classified by content):
 *   - <h1> headline (the page's single h1)
 *   - lede paragraph(s)
 *   - CTA paragraphs: <strong><a> primary, <em><a> secondary
 *   - 1..N images (editorial, with alt)
 * Template-slotted: authored nodes are MOVED into .hero-copy / .hero-media (EW1).
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].children.length
      && kids[0].querySelector('picture, img')) {
      kids = [...kids[0].childNodes].map((n) => {
        if (n.nodeType === 1) return n;
        // HARNESS-ONLY fallback (EW5): move a bare text node into a <p>.
        if (n.textContent.trim()) {
          const p = document.createElement('p');
          p.append(n);
          return p;
        }
        return null;
      }).filter(Boolean);
    }
    if (kids.length) out.push(...kids);
    else if (cell.textContent.trim()) {
      // HARNESS-ONLY fallback (EW5): wrap existing text nodes, never copy text.
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

const mediaOf = (el) => {
  const img = el.matches('picture, img') ? el : el.querySelector('picture, img');
  if (!img) return null;
  return img.closest('picture') || img;
};

export default function decorate(block) {
  const nodes = collectNodes(block);
  if (!nodes.length) return;

  const grid = document.createElement('div');
  grid.className = 'hero-grid';
  const copy = document.createElement('div');
  copy.className = 'hero-copy';
  const headline = document.createElement('div');
  headline.className = 'hero-headline';
  const lede = document.createElement('div');
  lede.className = 'hero-lede';
  const actions = document.createElement('div');
  actions.className = 'actions';
  const media = document.createElement('div');
  media.className = 'hero-media';
  const rest = document.createElement('div');
  rest.className = 'hero-rest';

  nodes.forEach((node) => {
    const m = mediaOf(node);
    const textless = !node.textContent.trim();
    if (m && textless) {
      media.append(wrapNode(m, 'hero-image'));
    } else if (node.matches('h1, h2, h3, h4, h5, h6')) {
      headline.append(node);
    } else if (node.querySelector('a') && node.textContent.trim() === node.querySelector('a').textContent.trim()) {
      actions.append(node);
    } else if (node.matches('p')) {
      lede.append(node);
    } else {
      rest.append(node);
    }
  });

  copy.append(headline);
  if (lede.children.length) copy.append(lede);
  if (actions.children.length) copy.append(actions);
  if (rest.children.length) copy.append(rest);
  grid.append(copy);
  if (media.children.length) grid.append(media);
  block.replaceChildren(grid);
}
