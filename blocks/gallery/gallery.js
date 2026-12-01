/**
 * gallery — centred intro (heading + sub-line) over a square image grid.
 *
 * Schema: stardust/eds-schema/index.json (section 2, prototype section.gallery; reconstructive).
 * Authoring: any rows/cells. Heading and text paragraphs form the intro; every image
 * becomes one grid cell (count = authored image count).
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

  const intro = document.createElement('div');
  intro.className = 'gallery-intro';
  const grid = document.createElement('div');
  grid.className = 'gallery-grid';

  nodes.forEach((node) => {
    const m = mediaOf(node);
    if (m && !node.textContent.trim()) {
      grid.append(wrapNode(m, 'gallery-cell'));
    } else if (node.matches('h1, h2, h3, h4, h5, h6')) {
      intro.append(wrapNode(node, 'gallery-title'));
    } else {
      intro.append(wrapNode(node, 'gallery-sub'));
    }
  });

  const out = [];
  if (intro.children.length) out.push(intro);
  out.push(grid);
  block.replaceChildren(...out);
}
