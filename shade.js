/* Komorebi: the shadow of two trees falling across the page. A Japanese maple stands near the paper
   (top right, darker, sharper) and a camphor further off (top left, paler, softer). Both are drawn as
   flat silhouettes on small canvases; styles.css blurs them and multiplies them over the page.
   Moving the pointer or scrolling stirs the leaves. "Sit a while" hides the words and leaves the shadows. */

(() => {
  // mulberry32: tiny seeded random, returns floats in [0, 1)
  const seeded = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  /* ---------- leaves: unit paths, stem at the origin, pointing along +x ---------- */

  function mapleLeaf() {
    const path = new Path2D();
    const lobes = [[-2.2, 0.42], [-1.45, 0.7], [-0.7, 0.92], [0, 1], [0.7, 0.92], [1.45, 0.7], [2.2, 0.42]];
    lobes.forEach(([angle, length], i) => {
      const at = (a, r) => [0.22 + Math.cos(a) * r, Math.sin(a) * r];
      if (i === 0) path.moveTo(0, 0);
      path.quadraticCurveTo(...at(angle - 0.3, length * 0.6), ...at(angle, length));
      const next = lobes[i + 1];
      if (next) path.quadraticCurveTo(...at(angle + 0.3, length * 0.6), ...at((angle + next[0]) / 2, 0.36));
      else path.quadraticCurveTo(...at(angle + 0.3, length * 0.6), 0, 0);
    });
    return path;
  }

  function camphorLeaf() {
    const path = new Path2D();
    path.moveTo(0, 0);
    path.bezierCurveTo(0.25, -0.36, 0.68, -0.32, 1.05, 0);
    path.bezierCurveTo(0.68, 0.32, 0.25, 0.36, 0, 0);
    return path;
  }

  /* ---------- trees: chains of short segments, every length relative to the viewport ---------- */

  const TREES = [
    {
      canvas: 'shade-far', leaf: camphorLeaf(), seed: 23, x: -0.04, y: -0.06, heading: 0.62,
      limbs: 4, spread: 0.34, joints: 8, step: 0.088, twig: 4, leafSize: 0.062, opposite: false, sway: 0.7
    },
    {
      canvas: 'shade-near', leaf: mapleLeaf(), seed: 8, x: 1.05, y: -0.08, heading: 2.42,
      limbs: 3, spread: 0.52, joints: 7, step: 0.105, twig: 3, leafSize: 0.07, opposite: true, sway: 1
    }
  ];

  function grow(tree) {
    const rand = seeded(tree.seed);
    const wobble = (n) => (rand() - 0.5) * n;

    function chain(joints, step, width, isTwig) {
      return Array.from({ length: joints }, (_, i) => {
        const tip = (i + 1) / joints;
        const side = i % 2 ? 1 : -1;
        const leaves = [];
        if (isTwig ? i > 0 : i > joints * 0.6) {
          const sides = tree.opposite ? [-1, 1] : [side];
          sides.forEach((s) => leaves.push({ turn: s * (0.75 + wobble(0.5)), size: tree.leafSize * (0.75 + rand() * 0.45), phase: rand() * 6.28 }));
        }
        if (i === joints - 1) leaves.push({ turn: wobble(0.4), size: tree.leafSize, phase: rand() * 6.28 });
        return {
          turn: wobble(0.3), step: step * (0.85 + rand() * 0.3), width: width * (1 - tip * 0.75), phase: rand() * 6.28, leaves,
          twigs: !isTwig && i > 0 ? [{ turn: side * (0.6 + rand() * 0.4), chain: chain(tree.twig, step * 0.55, width * 0.35, true) }] : []
        };
      });
    }

    return Array.from({ length: tree.limbs }, (_, i) => ({
      turn: (i - (tree.limbs - 1) / 2) * tree.spread + wobble(0.1),
      chain: chain(tree.joints, tree.step * (0.8 + rand() * 0.35), 0.009, false)
    }));
  }

  /* ---------- drawing ---------- */

  const RESOLUTION = 0.4; // the shadows are blurred anyway, so a small canvas is enough
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const layers = TREES.map((tree) => {
    const canvas = document.getElementById(tree.canvas);
    return { tree, canvas, ctx: canvas.getContext('2d'), limbs: grow(tree) };
  });
  let size = 0;
  let time = 0;
  let gust = 0; // signed push of the wind, eases back to 0

  function resize() {
    layers.forEach(({ canvas }) => {
      canvas.width = Math.round(canvas.clientWidth * RESOLUTION);
      canvas.height = Math.round(canvas.clientHeight * RESOLUTION);
    });
    const { width, height } = layers[0].canvas;
    size = Math.sqrt(width * height); // keeps the trees in proportion on both phones and wide screens
    draw();
  }

  function drawChain(layer, chain, x, y, heading, flex) {
    const { ctx, tree } = layer;
    let angle = heading;
    chain.forEach((joint) => {
      const breeze = Math.sin(time * 0.7 + joint.phase) * 0.012 + Math.sin(time * 0.31 + x / size) * 0.014;
      angle += joint.turn + (breeze + gust * 0.05) * flex * tree.sway;
      const nx = x + Math.cos(angle) * joint.step * size;
      const ny = y + Math.sin(angle) * joint.step * size;
      ctx.lineWidth = Math.max(0.6, joint.width * size);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      joint.twigs.forEach((t) => drawChain(layer, t.chain, nx, ny, angle + t.turn, flex * 1.6));
      joint.leaves.forEach((leaf) => {
        const flutter = Math.sin(time * 1.3 + leaf.phase) * (0.07 + Math.abs(gust) * 0.12) + gust * 0.2;
        const scale = leaf.size * size;
        ctx.save();
        ctx.translate(nx, ny);
        ctx.rotate(angle + leaf.turn + flutter);
        ctx.scale(scale, scale * (0.8 + 0.2 * Math.sin(time * 0.9 + leaf.phase)));
        ctx.fill(tree.leaf);
        ctx.restore();
      });
      x = nx;
      y = ny;
    });
  }

  function draw() {
    layers.forEach((layer) => {
      const { ctx, canvas, tree, limbs } = layer;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ctx.strokeStyle = '#2a2722';
      ctx.lineCap = 'round';
      limbs.forEach((limb) => drawChain(layer, limb.chain, tree.x * canvas.width, tree.y * canvas.height, tree.heading + limb.turn, 1));
    });
  }

  /* ---------- time and wind ---------- */

  const FRAME = 1000 / 30;
  let last = 0;
  let running = 0;

  function tick(now) {
    running = requestAnimationFrame(tick);
    if (now - last < FRAME - 2) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    time += dt * (1 + Math.abs(gust));
    gust *= Math.exp(-dt * 1.1);
    draw();
  }

  function play() {
    cancelAnimationFrame(running);
    if (still.matches) draw();
    else if (!document.hidden) running = requestAnimationFrame(tick);
  }

  const blow = (push) => { gust = Math.max(-2, Math.min(2, gust + push)); };
  // Rotating a downward branch by a positive angle swings its tip left, so the push is negated.
  addEventListener('pointermove', (e) => blow(-e.movementX * (sitting() ? 0.006 : 0.0015)), { passive: true });
  let scrolled = scrollY;
  addEventListener('scroll', () => { blow((scrollY - scrolled) * 0.0006); scrolled = scrollY; }, { passive: true });

  /* ---------- sit a while ---------- */

  const open = document.getElementById('sit-open');
  const room = document.getElementById('sit');
  const sitting = () => room.open;
  open.textContent = UI.sit;
  document.getElementById('sit-word').textContent = UI.sitWord;
  document.getElementById('sit-hint').textContent = UI.sitHint;

  open.addEventListener('click', () => {
    room.showModal(); // a real dialog: Esc closes it and focus returns to the button
    document.body.classList.add('sitting');
  });
  room.addEventListener('close', () => document.body.classList.remove('sitting'));

  // A tap closes it; a drag is wind.
  let downAt = null;
  room.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
  room.addEventListener('pointerup', (e) => {
    if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 8) room.close();
    downAt = null;
  });

  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', play);
  still.addEventListener('change', play);
  resize();
  play();
})();
