/**
 * faq — intro (heading + lede) beside an accordion of questions.
 *
 * Schema: stardust/eds-schema/index.json (section 5, prototype section.faq;
 * reconstructive — one item per two-cell row, count = authored question rows).
 * Authoring:
 *   - intro row (one cell): <h2> + lede paragraph
 *   - one row per question: question | answer
 * EW7: the question text is NOT hosted by an interactive element — it sits in
 * div.faq-question; the whole row takes the click, and the chevron-only
 * <button aria-expanded> is the keyboard toggle (labelled by the question).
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

const ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';

function cellNodes(cell) {
  const holder = document.createElement('div');
  const row = document.createElement('div');
  row.append(cell);
  holder.append(row);
  return collectNodes(holder);
}

export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;
  const uid = Math.random().toString(36).slice(2, 8);

  const grid = document.createElement('div');
  grid.className = 'faq-grid';
  const intro = document.createElement('div');
  intro.className = 'faq-intro';
  const list = document.createElement('div');
  list.className = 'faq-list';

  rows.forEach((row) => {
    const cells = [...row.children];
    if (cells.length >= 2) {
      const i = list.children.length;
      const item = document.createElement('div');
      item.className = 'faq-item';
      const head = document.createElement('div');
      head.className = 'faq-head';
      const question = document.createElement('div');
      question.className = 'faq-question';
      question.id = `faq-${uid}-q-${i}`;
      question.append(...cellNodes(cells[0]));
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'faq-toggle';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', `faq-${uid}-a-${i}`);
      toggle.setAttribute('aria-labelledby', question.id);
      toggle.innerHTML = ICON;
      head.append(question, toggle);
      const answer = document.createElement('div');
      answer.className = 'faq-answer';
      answer.id = `faq-${uid}-a-${i}`;
      answer.setAttribute('role', 'region');
      answer.setAttribute('aria-labelledby', question.id);
      answer.hidden = true;
      cells.slice(1).forEach((c) => answer.append(...cellNodes(c)));
      item.append(head, answer);
      const setOpen = (open) => {
        item.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        answer.hidden = !open;
      };
      head.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        setOpen(!item.classList.contains('is-open'));
      });
      list.append(item);
    } else {
      cellNodes(cells[0] || row).forEach((n) => {
        intro.append(wrapNode(n, /^H[1-6]$/.test(n.tagName) ? 'faq-title' : 'faq-lede'));
      });
    }
  });

  if (intro.children.length) grid.append(intro);
  grid.append(list);
  block.replaceChildren(grid);
}
