/**
 * articles — centred intro over a grid of linked article cards
 * (image, tag pill, date, title).
 *
 * Schema: stardust/eds-schema/index.json (section 4, prototype section.articles;
 * reconstructive — segmented on the card heading, count = authored h3 count).
 * Authoring:
 *   - intro row: <h2> + sub-line paragraph
 *   - one row per card: image | <p>Tag</p> <p>Date</p> <h3><a href>Title</a></h3>
 * Card-as-link (EW6): the card <a> takes the title link's href; the inner anchor is unwrapped.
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

  const counts = {};
  nodes.filter((n) => /^H[1-6]$/.test(n.tagName)).forEach((h) => {
    counts[h.tagName] = (counts[h.tagName] || 0) + 1;
  });
  const byCount = (a, b) => counts[b] - counts[a] || b.localeCompare(a);
  const cardTag = Object.keys(counts).sort(byCount)[0];

  // segment: a card opens at its first media/text after the previous card's heading
  const intro = [];
  const cards = [];
  let pending = [];
  nodes.forEach((node) => {
    if (node.tagName === cardTag && (counts[cardTag] > 1 || node.tagName === 'H3')) {
      cards.push({ parts: pending, heading: node });
      pending = [];
    } else if (!cards.length && !mediaOf(node) && (/^H[1-6]$/.test(node.tagName) || !pending.length)) {
      intro.push(node);
    } else {
      pending.push(node);
    }
  });

  const out = [];
  if (intro.length) {
    const introEl = document.createElement('div');
    introEl.className = 'articles-intro';
    intro.forEach((n) => {
      const cls = /^H[1-6]$/.test(n.tagName) ? 'articles-title' : 'articles-sub';
      introEl.append(wrapNode(n, cls));
    });
    out.push(introEl);
  }

  const grid = document.createElement('div');
  grid.className = 'articles-grid';
  cards.forEach(({ parts, heading }) => {
    const link = heading.querySelector('a');
    const card = document.createElement(link ? 'a' : 'div');
    card.className = 'article-card';
    if (link) {
      card.href = link.getAttribute('href');
      link.replaceWith(...link.childNodes);
    }
    const image = document.createElement('div');
    image.className = 'article-card-image';
    const body = document.createElement('div');
    body.className = 'article-card-body';
    const meta = document.createElement('div');
    meta.className = 'article-card-meta';
    const extra = [];
    parts.forEach((p) => {
      const m = mediaOf(p);
      if (m && !p.textContent.trim()) image.append(m);
      else if (!meta.children.length) meta.append(wrapNode(p, 'article-card-tag'));
      else if (meta.children.length === 1) meta.append(wrapNode(p, 'article-card-date'));
      else extra.push(p);
    });
    if (meta.children.length) body.append(meta);
    body.append(wrapNode(heading, 'article-card-title'));
    extra.forEach((p) => body.append(p));
    if (image.children.length) card.append(image);
    card.append(body);
    grid.append(card);
  });
  // leftovers (content after the last card heading)
  pending.forEach((n) => grid.append(n));
  out.push(grid);
  block.replaceChildren(...out);
}
