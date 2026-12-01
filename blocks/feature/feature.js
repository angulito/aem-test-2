/**
 * feature — featured story: image beside breadcrumb trail, title and byline.
 *
 * Schema: stardust/eds-schema/index.json (section 1, prototype section.feature; template-slotted).
 * Authoring (one row; classified by content, cell order free):
 *   - an image (editorial, with alt)
 *   - a <ul> of links — the breadcrumb trail (one editable unit, EW5)
 *   - <h2> title
 *   - byline paragraphs: "By <strong>Author</strong>", then the date / read-time line
 * Separators between crumbs are CSS (decorative).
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
  grid.className = 'feature-grid';
  const media = document.createElement('div');
  media.className = 'feature-media';
  const copy = document.createElement('div');
  copy.className = 'feature-copy';
  const crumbs = document.createElement('nav');
  crumbs.className = 'feature-crumbs';
  crumbs.setAttribute('aria-label', 'Breadcrumb');
  const headline = document.createElement('div');
  headline.className = 'feature-headline';
  const byline = document.createElement('div');
  byline.className = 'feature-byline';

  nodes.forEach((node) => {
    const m = mediaOf(node);
    if (m && !node.textContent.trim()) {
      media.append(m);
    } else if (node.matches('ul, ol')) {
      crumbs.append(node);
    } else if (node.matches('h1, h2, h3, h4, h5, h6')) {
      headline.append(node);
    } else {
      byline.append(wrapNode(node, byline.children.length ? 'feature-meta' : 'feature-author'));
    }
  });

  if (crumbs.children.length) copy.append(crumbs);
  copy.append(headline);
  if (byline.children.length) copy.append(byline);
  if (media.children.length) grid.append(media);
  grid.append(copy);
  block.replaceChildren(grid);
}
