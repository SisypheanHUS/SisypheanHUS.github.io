/* Post lock — a soft gate in front of posts marked `private: true`.
   Two questions: pick a dish (A–D), then type a number. Passing both is
   remembered on this device and opens every private post. There is no
   server: the posts still sit in data.js, so this keeps casual visitors
   out, not determined ones. */

const POST_LOCK = (() => {
  const KEY = 'private-unlocked';
  const DISH = '1';    // index in UI.lockDishes: Bún bò Huế
  const HAMLET = '22'; // the old hamlet number
  let step = 1;        // 1 = dish, 2 = hamlet; kept while the tab is open

  const isOpen = () => localStorage.getItem(KEY) === '1';

  const dishQuestion = () => `
    <fieldset class="lock-choices">
      <legend class="lock-ask">${L(UI.lockDishAsk)}</legend>
      ${UI.lockDishes.map((d, i) => `
        <label class="lock-choice"><input type="radio" name="a" value="${i}" required>
          <span>${'ABCD'[i]}. ${L(d)}</span></label>`).join('')}
    </fieldset>`;

  const hamletQuestion = () => `
    <div class="comments-field lock-hamlet">
      <label class="lock-ask" for="lock-hamlet">${L(UI.lockHamletAsk)}</label>
      <div class="lock-row">
        <input id="lock-hamlet" name="a" type="number" inputmode="numeric" min="1" required>
        <em class="lock-note">${L(UI.lockHamletNote)}</em>
      </div>
    </div>`;

  function render(post) {
    return `
    <div style="max-width:900px">
      ${sectionHeader('02', L(UI.blogTitle))}
      <p class="lock-post">${L(post.title)}</p>
      <form class="lock" autocomplete="off">
        <p class="lock-intro">${L(UI.lockIntro)}</p>
        ${step === 1 ? dishQuestion() : hamletQuestion()}
        <div class="comments-actions">
          <button type="submit" class="btn btn-secondary">${L(step === 1 ? UI.lockNext : UI.lockOpen)}</button>
          <span class="comments-status" aria-live="polite"></span>
        </div>
      </form>
    </div>`;
  }

  // rerender draws the page again after a step is passed.
  function mount(rerender) {
    const form = document.querySelector('form.lock');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const answer = String(new FormData(form).get('a')).trim();
      if (step === 1 && answer === DISH) {
        step = 2;
        rerender();
      } else if (step === 2 && answer === HAMLET) {
        localStorage.setItem(KEY, '1');
        rerender();
      } else {
        form.querySelector('.comments-status').textContent = L(UI.lockWrong);
      }
    });
  }

  return { isOpen, render, mount };
})();
