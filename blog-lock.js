/* Blog lock — a soft gate in front of the blog list and the posts.
   The reader picks my birthday from three lists (no typing). A right pick
   is remembered on this device. There is no server: the posts still sit in
   data.js, so this keeps casual visitors out, not determined ones. */

const BLOG_LOCK = (() => {
  const ANSWER = '2004-08-04';
  const KEY = 'blog-unlocked';
  const YEARS = { from: 2012, to: 1995 };

  const isOpen = () => localStorage.getItem(KEY) === ANSWER;
  const pad = (n) => String(n).padStart(2, '0');

  const select = (name, label, values) => `
    <label class="comments-field"><span>${L(label)}</span>
      <select name="${name}" required>
        <option value="">—</option>
        ${values.map((v) => `<option value="${v}">${v}</option>`).join('')}
      </select>
    </label>`;

  const range = (a, b) => {
    const out = [];
    for (let n = a; a <= b ? n <= b : n >= b; n += a <= b ? 1 : -1) out.push(n);
    return out;
  };

  function render() {
    return `
    <div style="max-width:900px">
      ${sectionHeader('02', L(UI.blogTitle))}
      <form class="lock" autocomplete="off">
        <p class="lock-ask">${L(UI.lockAsk)}</p>
        <div class="lock-row">
          ${select('d', UI.lockDay, range(1, 31).map(pad))}
          ${select('m', UI.lockMonth, range(1, 12).map(pad))}
          ${select('y', UI.lockYear, range(YEARS.from, YEARS.to))}
        </div>
        <div class="comments-actions">
          <button type="submit" class="btn btn-secondary">${L(UI.lockOpen)}</button>
          <span class="comments-status" aria-live="polite"></span>
        </div>
      </form>
    </div>`;
  }

  // onOpen re-renders the page once the right date is picked.
  function mount(onOpen) {
    const form = document.querySelector('form.lock');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const picked = `${f.get('y')}-${f.get('m')}-${f.get('d')}`;
      if (picked === ANSWER) {
        localStorage.setItem(KEY, ANSWER);
        onOpen();
      } else {
        form.querySelector('.comments-status').textContent = L(UI.lockWrong);
      }
    });
  }

  return { isOpen, render, mount };
})();
