(function () {
  const listEl = document.getElementById('list');
  const postEl = document.getElementById('post');
  const searchEl = document.getElementById('search');
  let posts = [];

  // Theme toggle (per-viewer convenience only)
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem('theme');
    if (saved) root.dataset.theme = saved;
  } catch (e) {}
  document.getElementById('theme').addEventListener('click', () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });

  function renderList(filter) {
    const q = (filter || '').trim().toLowerCase();
    const current = location.hash.slice(1);
    listEl.innerHTML = '';
    posts
      .filter(p => !q || (p.date + ' ' + p.title + ' ' + (p.tags || []).join(' ')).toLowerCase().includes(q))
      .forEach(p => {
        const a = document.createElement('a');
        a.href = '#' + p.date;
        if (p.date === current) a.className = 'active';
        const d = document.createElement('span');
        d.className = 'd';
        d.textContent = p.date;
        a.appendChild(d);
        a.appendChild(document.createTextNode(p.title));
        const r = loadRead(p.date);
        if (r.total) {
          const s = document.createElement('span');
          s.className = 'r' + (r.count === r.total ? ' all' : '');
          s.textContent = r.count === r.total ? 'đã đọc hết' : 'đã đọc ' + r.count + '/' + r.total;
          a.appendChild(s);
        }
        listEl.appendChild(a);
      });
    if (!listEl.children.length) listEl.innerHTML = '<p class="muted">Không có kết quả.</p>';
  }

  async function show(date) {
    const p = posts.find(x => x.date === date) || posts[0];
    if (!p) {
      postEl.innerHTML = '<h1>Chưa có bản tin</h1><p class="muted">Bản tin đầu tiên sẽ xuất hiện lúc 6h sáng.</p>';
      return;
    }
    try {
      const res = await fetch('posts/' + p.file + '?v=' + p.date, { cache: 'no-cache' });
      if (!res.ok) throw new Error(res.status);
      const md = await res.text();
      postEl.innerHTML = window.renderMarkdown(md);
      postEl.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
      enhanceReadState(p.date);
      document.title = p.title + ' · New News';
      window.scrollTo({ top: 0 });
    } catch (e) {
      postEl.innerHTML = '<p class="muted">Không tải được bản tin ' + p.date + '.</p>';
    }
    renderList(searchEl.value);
  }

  // Read tracking: each "### item" block and each "- [ ]" task line gets a checkbox.
  // State is kept per browser in localStorage under "read:<date>".
  function loadRead(date) {
    try { return JSON.parse(localStorage.getItem('read:' + date) || '{}'); } catch (e) { return {}; }
  }
  function saveRead(date, state) {
    try { localStorage.setItem('read:' + date, JSON.stringify(state)); } catch (e) {}
  }
  const slug = t => t.trim().toLowerCase().replace(/\s+/g, '-').slice(0, 80);

  function enhanceReadState(date) {
    const state = loadRead(date);
    const done = state.done || {};
    const units = [];
    const seen = {};
    const uid = base => { seen[base] = (seen[base] || 0) + 1; return seen[base] > 1 ? base + '~' + seen[base] : base; };

    postEl.querySelectorAll('h3').forEach(h => {
      const id = uid('h:' + slug(h.textContent));
      const sec = document.createElement('section');
      sec.className = 'item';
      h.parentNode.insertBefore(sec, h);
      let n = h;
      while (n) {
        const next = n.nextElementSibling;
        sec.appendChild(n);
        if (!next || /^H[123]$/.test(next.tagName)) break;
        n = next;
      }
      units.push({ id, el: sec, anchor: h });
    });
    postEl.querySelectorAll('li.task').forEach(li => {
      units.push({ id: uid('t:' + slug(li.textContent)), el: li, anchor: li });
    });
    if (!units.length) return;

    const progress = document.createElement('p');
    progress.className = 'progress';
    const h1 = postEl.querySelector('h1');
    if (h1) h1.after(progress); else postEl.prepend(progress);

    function update() {
      const n = units.filter(u => done[u.id]).length;
      progress.textContent = 'Đã đọc ' + n + '/' + units.length + ' mục';
      progress.classList.toggle('all', n === units.length);
      saveRead(date, { done, total: units.length, count: n });
      renderList(searchEl.value);
    }

    units.forEach(u => {
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.className = 'read-box';
      box.setAttribute('aria-label', 'Đánh dấu đã đọc');
      box.checked = !!done[u.id];
      u.el.classList.toggle('read', box.checked);
      box.addEventListener('change', () => {
        if (box.checked) done[u.id] = 1; else delete done[u.id];
        u.el.classList.toggle('read', box.checked);
        update();
      });
      u.anchor.prepend(box);
    });
    update();
  }

  searchEl.addEventListener('input', () => renderList(searchEl.value));
  window.addEventListener('hashchange', () => show(location.hash.slice(1)));

  fetch('posts/index.json', { cache: 'no-cache' })
    .then(r => r.json())
    .then(data => {
      posts = data.sort((a, b) => b.date.localeCompare(a.date));
      renderList();
      show(location.hash.slice(1));
    })
    .catch(() => { postEl.innerHTML = '<p class="muted">Không tải được danh sách bản tin.</p>'; });
})();
