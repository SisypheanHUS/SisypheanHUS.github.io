/* Flower photographs: tweedia and hoa giấy (bougainvillea) from Wikimedia Commons
   (see assets/flowers/CREDITS.md), cut out and served as WebP. FLOWERS.footer is a
   small fixed sprig at the end of every page. */

const FLOWERS = (() => {
  function bloom(name, { w, o = 0.85, r = 0, flip = false, deep = false, pos = '' }) {
    const vars = `--w:${w}px;--o:${o};--r:${r.toFixed(1)}deg;--f:${flip ? -1 : 1};${pos}`;
    return `<img src="assets/flowers/${name}.webp" alt="" class="bloom${deep ? ' bloom-deep' : ''}" style="${vars}">`;
  }

  const footer = [
    bloom('tweedia-g', { w: 42, r: -14 }),
    bloom('hoa-giay-a', { w: 46, r: 8 }),
    bloom('tweedia-b', { w: 40, r: 22, flip: true })
  ].join('');

  return { footer };
})();
