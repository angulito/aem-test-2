/**
 * cta — closing card: full-bleed background photo under a bottom shade, with
 * heading, lede and CTA anchored bottom-left. Use in an `inverse` section.
 *
 * Schema: stardust/eds-schema/index.json (section 6, prototype section.cta; template-slotted).
 * Authoring (one row, classified by content): an image (background, editorial with alt),
 * <h2>, lede paragraph(s), CTA paragraph(s) (<strong><a> primary).
 */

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

  const card = document.createElement('div');
  card.className = 'cta-card';
  const bg = document.createElement('div');
  bg.className = 'cta-bg';
  const shade = document.createElement('div');
  shade.className = 'cta-shade';
  const body = document.createElement('div');
  body.className = 'cta-body';
  const headline = document.createElement('div');
  headline.className = 'cta-headline';
  const lede = document.createElement('div');
  lede.className = 'cta-lede';
  const actions = document.createElement('div');
  actions.className = 'actions';

  nodes.forEach((node) => {
    const m = mediaOf(node);
    const link = node.querySelector('a');
    if (m && !node.textContent.trim()) {
      if (!bg.children.length) bg.append(m);
      else lede.append(m);
    } else if (/^H[1-6]$/.test(node.tagName)) {
      headline.append(node);
    } else if (link && node.textContent.trim() === link.textContent.trim()) {
      actions.append(node);
    } else {
      lede.append(node);
    }
  });

  body.append(headline);
  if (lede.children.length) body.append(lede);
  if (actions.children.length) body.append(actions);
  if (bg.children.length) card.append(bg);
  card.append(shade, body);
  block.replaceChildren(card);
}
