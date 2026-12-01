/**
 * testimonials — tabbed testimonials: one panel (photo + name, role, quote) per tab;
 * the tab list shows avatar + name + role. Keyboard: arrows / Home / End (WAI-ARIA tabs).
 *
 * Schema: stardust/eds-schema/index.json (section 3, prototype section.testimonials;
 * reconstructive — one row per testimonial, count = tab count).
 * Authoring, one row per testimonial (cells by content, not index):
 *   - first image = panel photo (alt = person), second image = tab avatar (alt "")
 *   - <p><strong>Name</strong></p>, <p>Role</p>, <p>“Quote”</p>
 * The tab's name/role are presentational clones of the authored panel lines
 * (stripInstrumentation, EW4); the authored lines stay editable in the panel.
 * Tabs are <button>s that host no authored text (EW7).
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

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  el.removeAttribute('data-image-index');
  return el;
}

function cloneInline(p, tag) {
  const span = document.createElement(tag);
  [...p.childNodes].forEach((n) => {
    // a lone <strong> line clones as its children (the tab wraps the name in its own <strong>)
    if (n.nodeType === 1 && n.matches('strong, b')) {
      span.append(...[...n.childNodes].map((c) => c.cloneNode(true)));
    } else {
      span.append(n.cloneNode(true));
    }
  });
  return stripInstrumentation(span);
}

function parseRow(row) {
  const wrapperBlock = document.createElement('div');
  wrapperBlock.append(row);
  const nodes = collectNodes(wrapperBlock);
  const imgs = [];
  const texts = [];
  nodes.forEach((node) => {
    const m = mediaOf(node);
    if (m && !node.textContent.trim()) imgs.push(m);
    else texts.push(node);
  });
  let nameIdx = texts.findIndex((t) => t.querySelector('strong, b') && t.textContent.trim() === t.querySelector('strong, b').textContent.trim());
  if (nameIdx < 0) nameIdx = 0;
  const name = texts[nameIdx];
  const others = texts.filter((t, i) => i !== nameIdx);
  return {
    photo: imgs[0], avatar: imgs[1], name, role: others[0], quote: others.slice(1),
  };
}

export default function decorate(block) {
  const rows = [...block.children].filter((r) => r.textContent.trim() || r.querySelector('picture, img'));
  if (!rows.length) return;
  const items = rows.map(parseRow).filter((it) => it.name || it.photo);
  const uid = Math.random().toString(36).slice(2, 8);

  const panels = document.createElement('div');
  panels.className = 'testimonials-panels';
  const tablist = document.createElement('div');
  tablist.className = 'testimonials-tabs';
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', 'Testimonials');

  const tabs = [];
  const panelEls = [];
  items.forEach((it, i) => {
    const tabId = `testimonials-${uid}-tab-${i}`;
    const panelId = `testimonials-${uid}-panel-${i}`;

    const panel = document.createElement('div');
    panel.className = 'testimonials-panel';
    panel.id = panelId;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabId);
    panel.tabIndex = 0;
    if (it.photo) panel.append(wrapNode(it.photo, 'testimonials-media'));
    const body = document.createElement('div');
    body.className = 'testimonials-body';
    const who = document.createElement('div');
    who.className = 'testimonials-who';
    if (it.name) who.append(wrapNode(it.name, 'testimonials-name'));
    if (it.role) who.append(wrapNode(it.role, 'testimonials-role'));
    body.append(who);
    it.quote.forEach((q) => body.append(wrapNode(q, 'testimonials-quote')));
    panel.append(body);
    panels.append(panel);
    panelEls.push(panel);

    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'testimonials-tab';
    tab.id = tabId;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panelId);
    const avatar = document.createElement('span');
    avatar.className = 'testimonials-avatar';
    if (it.avatar) avatar.append(it.avatar);
    const label = document.createElement('span');
    label.className = 'testimonials-tab-text';
    if (it.name) {
      const strong = cloneInline(it.name, 'strong');
      label.append(strong);
    }
    if (it.role) label.append(cloneInline(it.role, 'span'));
    tab.append(avatar, label);
    tablist.append(tab);
    tabs.push(tab);
  });

  const select = (index, focus) => {
    tabs.forEach((t, i) => {
      const on = i === index;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panelEls[i].classList.toggle('is-active', on);
      panelEls[i].hidden = !on;
    });
    if (focus) tabs[index].focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i, false));
    tab.addEventListener('keydown', (e) => {
      const keys = {
        ArrowRight: i + 1,
        ArrowDown: i + 1,
        ArrowLeft: i - 1,
        ArrowUp: i - 1,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!(e.key in keys)) return;
      e.preventDefault();
      select((keys[e.key] + tabs.length) % tabs.length, true);
    });
  });

  block.replaceChildren(panels, tablist);
  if (tabs.length) select(0, false);
}
