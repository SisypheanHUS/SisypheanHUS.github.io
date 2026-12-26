/* The film look: every page opens on a wide still with its line as a subtitle, and the blog is one long
   film you scroll through (the reel). Posts without a photograph become intertitles, the text cards of
   silent films. Which photograph a post or page uses is set in STILLS at the end of data.js. */

const FILM = (() => {
  // The still for a post: its entry in STILLS, or else the first photograph in its body, or none.
  function stillOf(post) {
    if (post.slug in STILLS.posts) return STILLS.posts[post.slug];
    const first = post.body.find((b) => b.img || b.pair);
    return first ? { img: first.img || first.pair[0].img } : null;
  }

  const photo = (still, source = 'src') => `<img ${source}="${still.img}" alt="" style="object-position:${still.at || '50% 50%'}">`;

  /* One wide frame. `sub` is the yellow subtitle, `small` the plain line under it. */
  function scene({ still, title, sub, small, cls = '' }) {
    return `
    <header class="scene ${cls}">
      ${still ? photo(still) : ''}
      <div class="scene-title"><h1>${title}</h1></div>
      ${sub || small ? `<p class="subtitle">${sub ? `<i>${sub}</i>` : ''}${small ? `<span>${small}</span>` : ''}</p>` : ''}
    </header>`;
  }

  const lines = (p) => L(p.excerpt).split(' / ').join('<br>');
  const postLine = (p) => `${L(p.title)}, ${p.date.slice(0, 4)}${p.private ? ` · ${L(UI.lockPrivate)}` : ''}`;

  /* Hidden from screen readers and the Tab key: the list under the reel holds the same links. */
  function reel(posts) {
    const shots = posts.map((p) => {
      const still = stillOf(p);
      return `
      <a class="shot${still ? '' : ' intertitle'}" href="#/blog/${p.slug}" data-from="blog" tabindex="-1">
        ${still ? photo(still, 'data-src') : ''}
        <span class="subtitle"><i>${lines(p)}</i><span>${postLine(p)}</span></span>
      </a>`;
    }).join('');
    return `
    <section class="reel" style="--shots:${posts.length}">
      <div class="reel-screen">
        <div class="frame" aria-hidden="true">${shots}</div>
        <button type="button" id="skip-reel">${L(UI.skipReel)}</button>
      </div>
    </section>`;
  }

  /* Scroll position decides which shot is on screen; the last part of each shot dissolves into the next. */
  const DISSOLVE = 0.2;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  function playReel() {
    const box = document.querySelector('.reel');
    if (!box) return;
    const shots = box.querySelectorAll('.shot');
    const run = box.offsetHeight - box.firstElementChild.offsetHeight;
    const at = Math.max(0, Math.min(shots.length - 0.001, (scrollY - box.offsetTop) / run * shots.length));
    const now = Math.floor(at);
    const part = at - now;
    const isLast = now === shots.length - 1;
    const front = !isLast && part > 1 - DISSOLVE / 2 ? now + 1 : now;
    shots.forEach((el, i) => {
      const img = el.querySelector('img');
      if (img && !img.src && Math.abs(i - now) < 3) img.src = img.dataset.src;
      const shade = i === now ? 1 : i === now + 1 ? Math.max(0, (part - 1 + DISSOLVE) / DISSOLVE) : 0;
      el.style.opacity = shade;
      el.style.visibility = shade ? 'visible' : 'hidden';
      el.style.pointerEvents = i === front ? 'auto' : 'none';
      // Words leave before the dissolve starts, so two subtitles never overlap.
      el.querySelector('.subtitle').style.opacity = i === now && (isLast || part < 1 - DISSOLVE) ? 1 : 0;
      if (img && shade && !calm.matches) img.style.transform = `scale(${1.04 + 0.05 * (at - i)}) translateX(${(i % 2 ? 1 : -1) * (at - i)}%)`;
    });
  }

  // Film grain: one small tile of noise, shifted by a CSS animation.
  const tile = document.createElement('canvas');
  tile.width = tile.height = 200;
  const g = tile.getContext('2d');
  const noise = g.createImageData(200, 200);
  for (let i = 0; i < noise.data.length; i += 4) {
    noise.data[i] = noise.data[i + 1] = noise.data[i + 2] = Math.random() * 255;
    noise.data[i + 3] = 255;
  }
  g.putImageData(noise, 0, 0);
  document.documentElement.style.setProperty('--grain', `url(${tile.toDataURL()})`);

  addEventListener('scroll', playReel, { passive: true });
  addEventListener('resize', playReel);

  return { scene, reel, playReel, stillOf, photo, lines };
})();
