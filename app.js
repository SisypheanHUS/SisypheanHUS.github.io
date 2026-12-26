/* Renderer + hash router. Routes: #/ #/blog #/blog/:slug
   #/publications #/materials #/resume #/about #/next. Hashes that do not
   start with "#/" are in-page anchors (post TOC) and are ignored here. */

const state = {
  page: 'home',
  doc: null,
  prev: 'blog',
  tag: 'all',
  query: ''
};

const L = (o) => {
  if (o == null) return '';
  if (typeof o === 'string') return o;
  return o.en;
};

/* ---------- shared fragments ---------- */

const sectionHead = (title, extra) => `<div class="section-head"><h2>${title}</h2>${extra || ''}</div>`;

const emptyState = () => `<p class="lead">${L(UI.emptyTitle)} ${L(UI.emptyBody)}</p>`;

const postMeta = (p) => `<span class="meta">${p.date} · ${L(p.read)}${p.private ? ` · ${L(UI.lockPrivate)}` : ''}</span>`;

const tagList = (tags) => `<span class="tags">${tags.map((t) => `<span class="tag">${t}</span>`).join('')}</span>`;

// Film credits: the role on one side of the gutter, the name on the other.
const credits = (rows) => `<dl class="credits">${rows.map(([role, name]) => `<div><dt>${role}</dt><dd>${name}</dd></div>`).join('')}</dl>`;

/* ---------- section renderers ---------- */

function renderHome() {
  const now = HOME.now.map((n) => [L(n.role), `
    <b>${n.org}</b>
    <p>${L(n.what)}</p>
    ${n.quip ? `<p class="quip">${n.quip}</p>` : ''}`]);
  // Only the book being read now; the rest of HOME.reading stays in data.js, hidden.
  const reading = HOME.reading.filter((b) => b.now).map((b) => [L(UI.readingTitle), `<b>${b.title}</b><p>${b.ref}</p>`]);

  const latest = POSTS.slice(0, 3).map((p) => {
    const still = FILM.stillOf(p);
    return `
    <a href="#/blog/${p.slug}" class="still-card" data-from="home">
      <span class="still${still ? '' : ' intertitle'}">${still ? FILM.photo(still) : `<i>${FILM.lines(p)}</i>`}</span>
      <b>${L(p.title)}</b>
      ${postMeta(p)}
    </a>`;
  }).join('');

  return `
  ${FILM.scene({ still: STILLS.home, title: 'Đinh Thái Tuấn', sub: L(UI.epigraph), small: L(UI.epigraphSource), cls: 'opening' })}
  <div class="page">
    <section class="intro">
      <div>
        <h2>${L(HOME.headline)}</h2>
        <p>${L(HOME.intro)}</p>
        <div class="actions">
          <a href="#/blog" class="btn btn-primary">${L(UI.readWriting)}</a>
          <a href="#/resume" class="btn">${L(UI.seeResume)}</a>
        </div>
      </div>
      <img src="assets/polaroid.webp" alt="Dinh Thai Tuan" width="720" height="1118" class="polaroid">
    </section>
    <section class="asides">${HOME.stats.map((s) => `<p>${L(s.label)}</p>`).join('')}</section>
    <section>
      ${sectionHead(L(UI.latestTitle), `<a href="#/blog">${L(UI.all)}</a>`)}
      <div class="stills">${latest}</div>
    </section>
    <section>
      ${sectionHead(L(UI.nowTitle))}
      ${credits(now.concat(reading))}
    </section>
  </div>`;
}

function renderBlog() {
  const allTags = [...new Set(POSTS.flatMap((p) => p.tags))];
  const chips = ['all'].concat(allTags).map((t) =>
    `<button class="chip${state.tag === t ? ' on' : ''}" aria-pressed="${state.tag === t}" data-tag="${t}">${t === 'all' ? L(UI.all) : t}</button>`).join('');

  const rows = POSTS.filter((p) => state.tag === 'all' || p.tags.includes(state.tag)).map((p) => `
    <a href="#/blog/${p.slug}" class="post-row" data-from="blog">
      ${postMeta(p)}
      <span><b>${L(p.title)}</b><span>${L(p.excerpt)}</span></span>
    </a>`).join('');

  return `
  <h1 class="unseen">${L(UI.blogTitle)}</h1>
  ${FILM.reel(POSTS)}
  <div class="page" id="all-posts">
    ${sectionHead(L(UI.allPosts))}
    ${POSTS.length === 0 ? emptyState() : ''}
    <div id="tag-chips" class="chips">${chips}</div>
    ${rows}
  </div>`;
}

function renderPost(slug) {
  const src = POSTS.find((p) => p.slug === slug);
  if (!src) return renderBlog();

  const figure = (f) => `
    <figure>
      <img src="${f.img}" alt="${f.cap || ''}" loading="lazy">
      ${f.cap ? `<figcaption>${f.cap}</figcaption>` : ''}
    </figure>`;
  const blocks = src.body.map((b) => {
    if (b.h) return `<h3 id="${b.id || ''}">${L(b.h)}</h3>`;
    if (b.p) return `<p>${L(b.p)}</p>`;
    if (b.math) return `<div class="math">${b.math}</div>`;
    if (b.code) return `<pre>${b.code}</pre>`;
    if (b.img) return figure(b);
    if (b.pair) return `<div class="pair">${b.pair.map(figure).join('')}</div>`;
    if (b.note) return `<p class="note">${b.note === 'draft' ? L(UI.draft) : L(b.note)}</p>`;
    return '';
  }).join('');

  const toc = src.body.filter((b) => b.h).map((b) => `<a href="#${b.id}">${L(b.h)}</a>`).join('');

  return `
  ${FILM.scene({ still: FILM.stillOf(src), title: L(src.title), small: `${src.date} · ${L(src.read)}` })}
  <article class="post">
    <aside class="post-side">
      <a href="#/${state.prev === 'home' ? '' : state.prev}">← ${L(UI.back)}</a>
      ${toc ? `<nav class="toc" aria-label="${L(UI.contents)}">${toc}</nav>` : ''}
    </aside>
    <div class="post-body">
      ${blocks}
      <div class="post-end">${tagList(src.tags)}</div>
      ${renderComments(src.slug)}
    </div>
  </article>`;
}

function renderPublications() {
  return `
  ${FILM.scene({ still: STILLS.publications, title: L(UI.pubsTitle) })}
  <div class="page">
    ${credits(PUBS.map((p) => [L(p.kind), `<b>${L(p.title)}</b><p>${p.authors}</p><p class="dim">${L(p.venue)}</p>`]))}
  </div>`;
}

function renderMaterials() {
  const groups = MATERIALS.map((g) => `
    <section>
      ${sectionHead(g.name, `<span class="meta">${g.items.length} ${L(UI.titles)}</span>`)}
      ${g.items.map((m) => `
        <div class="book">
          <div><b>${m.title}</b><span class="meta">${m.ref} (${m.formats})</span></div>
          <p>${m.note}</p>
        </div>`).join('')}
    </section>`).join('');

  return `
  ${FILM.scene({ still: STILLS.materials, title: L(UI.materialsTitle), sub: UI.canonTitle })}
  <div class="page">
    <p class="lead">${L(UI.materialsIntro)}</p>
    ${groups}
  </div>`;
}

function renderResume() {
  const part = (title, rows) => `<section><h2 class="credits-title">${title}</h2>${credits(rows)}</section>`;
  const when = (text) => `<span class="meta">${text}</span>`;

  const education = [[L(RESUME.degree), `<b>${L(RESUME.school)}</b>${when(L(RESUME.years))}<p>${L(RESUME.courses)}</p>`]];
  const roles = RESUME.roles.map((r) => [L(r.role), `
    <b>${L(r.org)}</b>
    ${when(`${r.when} · ${L(r.place)}`)}
    ${r.quip ? `<p class="quip">${r.quip}</p>` : ''}
    ${r.bullets.length ? `<ul>${r.bullets.map((b) => `<li>${L(b)}</li>`).join('')}</ul>` : ''}`]);
  const projects = PROJECTS.map((p) => [L(p.kind), `
    <b>${L(p.title)}</b>
    ${when(p.date)}
    <p>${L(p.summary)}</p>
    ${tagList(p.tags || [])}
    <p class="links">
      ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${L(UI.liveSite)}</a>` : ''}
      ${p.source ? `<a href="${p.source}" target="_blank" rel="noopener">${L(UI.sourceCode)}</a>` : ''}
    </p>`]);

  return `
  ${FILM.scene({ still: STILLS.resume, title: L(UI.resumeTitle), sub: L(UI.role) })}
  <div class="page">
    <p class="actions resume-pdf"><a href="uploads/Curriculum_Vitae.pdf" target="_blank" class="btn btn-primary">${L(UI.downloadPdf)}</a></p>
    ${part(L(UI.education), education)}
    ${part(L(UI.experience), roles)}
    ${part(L(UI.projectsTitle), projects)}
    ${part(L(UI.skills), RESUME.skills.map((s) => [L(s.group), s.items.map(L).join(', ')]))}
    <section><h2 class="credits-title">${L(UI.awards)}</h2><ul class="awards">${RESUME.awards.map((a) => `<li>${L(a)}</li>`).join('')}</ul></section>
    ${part(L(UI.activitiesTitle), ACTIVITIES.map((a) => [a.when, L(a.what)]))}
  </div>`;
}

function renderAbout() {
  return `
  ${FILM.scene({ still: STILLS.about, title: L(UI.aboutTitle), sub: L(HOME.headline) })}
  <div class="page about">
    <div class="prose">${ABOUT.paras.map((p) => `<p>${L(p)}</p>`).join('')}</div>
    <aside>
      <div class="portraits">
        <img src="assets/portrait-garden.jpg" alt="Dinh Thai Tuan sitting among potted plants" width="840" height="1050">
        <img src="assets/portrait-id.jpg" alt="ID photo of Dinh Thai Tuan" width="450" height="600" class="portrait-id">
      </div>
      <div class="contacts">
        <a href="mailto:dinhthaituan48@gmail.com">dinhthaituan48@gmail.com</a>
        <a href="https://github.com/SisypheanHUS" target="_blank" rel="noopener">github.com/SisypheanHUS</a>
        <a href="https://www.linkedin.com/in/SisypheanHUS" target="_blank" rel="noopener">linkedin.com/in/SisypheanHUS</a>
      </div>
    </aside>
  </div>`;
}

function renderNext() {
  const { focus, todo, vision } = NEXT;
  const goal = focus ? `${L(UI.nextFocus)}: ${focus.title}${focus.by ? `, ${focus.by}` : ''}` : '';

  // Open items first; finished ones sink to the end, struck through.
  const ordered = todo.filter((t) => !t.done).concat(todo.filter((t) => t.done));
  const items = ordered.map((t) => {
    const when = t.done ? L(UI.nextDone) : t.by;
    return `<li${t.done ? ' class="done"' : ''}><b>${t.title}</b>${t.note ? `<span>${t.note}</span>` : ''}${when ? `<span class="meta">${when}</span>` : ''}</li>`;
  }).join('');

  const board = vision.map((v) => `
    <figure>
      <img src="${v.img}" alt="${v.cap || ''}" loading="lazy">
      ${v.cap ? `<figcaption>${v.cap}</figcaption>` : ''}
    </figure>`).join('');

  return `
  ${HILL.scene(L(UI.nextTitle), goal)}
  <div class="page">
    ${focus && focus.why ? `<p class="lead">${focus.why}</p>` : ''}
    ${focus && focus.img ? `<img src="${focus.img}" alt="">` : ''}
    ${todo.length ? `<section>${sectionHead(L(UI.nextTodo))}<ul class="todo">${items}</ul></section>` : ''}
    ${vision.length ? `<section>${sectionHead(L(UI.nextVision))}<div class="vision-board">${board}</div></section>` : ''}
  </div>`;
}

function renderSearch() {
  const q = state.query.trim().toLowerCase();
  const hit = (s) => (s || '').toLowerCase().indexOf(q) >= 0;

  const results = []
    .concat(POSTS.filter((p) => hit(L(p.title)) || hit(L(p.excerpt)) || hit(p.tags.join(' ')))
      .map((p) => ({ kind: L(UI.kindPost), title: L(p.title), excerpt: L(p.excerpt), href: `#/blog/${p.slug}`, from: 'blog' })))
    .concat(PROJECTS.filter((p) => hit(L(p.title)) || hit(L(p.summary)) || hit((p.tags || []).join(' ')))
      .map((p) => ({ kind: L(UI.kindProject), title: L(p.title), excerpt: L(p.summary), href: '#/resume' })))
    .concat(MATERIALS.reduce((acc, g) => acc.concat(g.items.filter((m) => hit(m.title) || hit(m.ref) || hit(m.note))
      .map((m) => ({ kind: g.name, title: m.title, excerpt: m.ref + ' · ' + m.formats, href: '#/materials' }))), []));

  const rows = results.map((r) => `
    <a href="${r.href}" class="post-row" ${r.from ? `data-from="${r.from}"` : ''}>
      <span class="meta">${r.kind}</span>
      <span><b>${r.title}</b><span>${r.excerpt}</span></span>
    </a>`).join('');

  return `
  <div class="page">
    ${sectionHead(`${L(UI.resultsFor)} “${esc(state.query)}”`, `<span class="meta">${results.length} ${L(UI.results)}</span>`)}
    ${rows || `<p class="lead">${L(UI.noResults)}</p>`}
  </div>`;
}

/* ---------- chrome ---------- */

function renderNav() {
  const searching = state.query.trim().length > 1;
  document.getElementById('nav').innerHTML = NAV.map((n) => `
    <a href="#/${n.id === 'home' ? '' : n.id}"${state.page === n.id && !searching ? ' aria-current="page"' : ''}>${L(n.label)}</a>`).join('');
}

function renderChrome() {
  document.getElementById('search-input').placeholder = L(UI.search);
  document.getElementById('footer-motto').textContent = L(UI.builtWith);
  document.getElementById('footer-credits').textContent = L(UI.flowerCredits);
}

/* ---------- math ---------- */

function typeset(tries) {
  const n = tries || 0;
  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(document.getElementById('view'), {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    } catch (e) {}
  } else if (n < 25) {
    setTimeout(() => typeset(n + 1), 200);
  }
}

/* ---------- comments (Cloudflare Worker + D1, see comments/) ---------- */

const COMMENTS_API = 'https://sisyphean-comments.darkskyqa.workers.dev';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderComments(slug) {
  return `
  <section class="comments" data-post="${slug}">
    <h3 class="comments-title">${L(UI.commentsTitle)}</h3>
    <ol class="comments-list"><li class="comments-note">${L(UI.commentsLoading)}</li></ol>
    <form class="comments-form" autocomplete="off">
      <label class="comments-field"><span>${L(UI.commentName)}</span><input name="name" maxlength="40" required></label>
      <label class="comments-field"><span>${L(UI.commentText)}</span><textarea name="text" rows="4" maxlength="2000" required></textarea></label>
      <label class="comments-trap" aria-hidden="true">Website<input name="website" tabindex="-1"></label>
      <div class="comments-actions">
        <button type="submit" class="btn">${L(UI.commentSend)}</button>
        <span class="comments-status"></span>
      </div>
    </form>
  </section>`;
}

const commentItem = (c) => `
  <li class="comment">
    <div class="comment-head"><span class="comment-name">${esc(c.name)}</span><span class="comment-date">${esc(String(c.at).slice(0, 10))}</span></div>
    <p class="comment-text">${esc(c.text)}</p>
  </li>`;

function mountComments() {
  const box = document.querySelector('.comments[data-post]');
  if (!box) return;
  const slug = box.dataset.post;
  const list = box.querySelector('.comments-list');
  const form = box.querySelector('.comments-form');
  const status = box.querySelector('.comments-status');
  const opened = Date.now();
  const items = [];
  const paint = () => {
    list.innerHTML = items.length ? items.map(commentItem).join('') : `<li class="comments-note">${L(UI.commentsEmpty)}</li>`;
  };

  fetch(`${COMMENTS_API}/?post=${encodeURIComponent(slug)}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => { items.push(...d.comments); paint(); })
    .catch(() => { list.innerHTML = `<li class="comments-note">${L(UI.commentsOffline)}</li>`; });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const btn = form.querySelector('button');
    btn.disabled = true;
    status.textContent = L(UI.commentSending);
    try {
      const r = await fetch(`${COMMENTS_API}/`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ post: slug, name: f.get('name'), text: f.get('text'), website: f.get('website'), t: opened })
      });
      if (!r.ok) throw new Error(String(r.status));
      const d = await r.json();
      items.push(d.comment);
      paint();
      form.reset();
      status.textContent = '';
    } catch {
      status.textContent = L(UI.commentFail);
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- router + render ---------- */

function render() {
  renderChrome();
  renderNav();
  const view = document.getElementById('view');
  const searching = state.query.trim().length > 1;

  const post = state.doc && POSTS.find((p) => p.slug === state.doc);
  const locked = !searching && post && post.private && !POST_LOCK.isOpen();

  let html;
  if (searching) html = renderSearch();
  else if (locked) html = POST_LOCK.render(post);
  else if (state.doc) html = renderPost(state.doc);
  else if (state.page === 'home') html = renderHome();
  else if (state.page === 'blog') html = renderBlog();
  else if (state.page === 'publications') html = renderPublications();
  else if (state.page === 'materials') html = renderMaterials();
  else if (state.page === 'resume') html = renderResume();
  else if (state.page === 'about') html = renderAbout();
  else if (state.page === 'next') html = renderNext();
  else html = renderHome();

  view.innerHTML = html;
  FILM.playReel();
  HILL.mount();
  HILL.wake();
  typeset();
  if (locked) POST_LOCK.mount(render);
  else if (state.doc && !searching) mountComments();
}

let reelAt = 0; // how far into the blog reel the reader was

function route() {
  const h = location.hash;
  if (h && !h.startsWith('#/')) return; // in-page anchor (post TOC)
  const parts = (h || '#/').slice(2).split('/').filter(Boolean);
  const page = parts[0] || 'home';
  const valid = NAV.some((n) => n.id === page);
  if (state.page === 'blog' && !state.doc) reelAt = scrollY;
  const resume = state.page === 'blog' && state.doc && page === 'blog' && !parts[1];
  state.page = valid ? page : 'home';
  state.doc = (page === 'blog' && parts[1]) ? parts[1] : null;
  state.query = '';
  document.getElementById('search-input').value = '';
  render();
  window.scrollTo(0, resume ? reelAt : 0);
}

/* ---------- events ---------- */

document.getElementById('search-input').addEventListener('input', (e) => {
  state.query = e.target.value;
  render();
});

// Track which section a post was opened from, and handle tag chips.
document.addEventListener('click', (e) => {
  const from = e.target.closest('[data-from]');
  if (from) state.prev = from.dataset.from;
  const chip = e.target.closest('.chip');
  if (chip) {
    state.tag = chip.dataset.tag;
    render();
  }
  if (e.target.closest('#skip-reel')) document.getElementById('all-posts').scrollIntoView();
  // A link to the hash we are already on fires no hashchange event,
  // which would leave a search overlay stuck — re-route by hand.
  const link = e.target.closest('a[href^="#/"]');
  if (link && link.getAttribute('href') === location.hash) route();
});

window.addEventListener('hashchange', route);
document.getElementById('footer-sprig').innerHTML = FLOWERS.footer;
route();
