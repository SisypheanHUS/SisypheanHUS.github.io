/* Flower photographs: tweedia and hoa giấy (bougainvillea) from Wikimedia Commons
   (see assets/flowers/CREDITS.md), cut out and served as WebP. Two small fixed sprigs:
   FLOWERS.rail under the navigation and FLOWERS.footer. */

const FLOWERS = (() => {
  function bloom(name, { w, o = 0.85, r = 0, flip = false, deep = false, pos = '' }) {
    const vars = `--w:${w}px;--o:${o};--r:${r.toFixed(1)}deg;--f:${flip ? -1 : 1};${pos}`;
    return `<img src="assets/flowers/${name}.webp" alt="" class="bloom${deep ? ' bloom-deep' : ''}" style="${vars}">`;
  }

  const rail = [
    bloom('hoa-giay-b', { w: 190, o: 0.7, r: -12, pos: 'left:-10px;top:0' }),
    bloom('tweedia-d', { w: 96, o: 0.9, r: 18, pos: 'left:70px;top:70px' })
  ].join('');

  const footer = [
    bloom('tweedia-g', { w: 42, r: -14 }),
    bloom('hoa-giay-a', { w: 46, r: 8 }),
    bloom('tweedia-b', { w: 40, r: 22, flip: true })
  ].join('');

  return { rail, footer };
})();
