/* Sisyphus, twice.
   1. The playhead: a tiny figure in the black bar at the foot of the screen, pushing the stone as you scroll.
      Reach the end of a page and the stone rolls back to the start.
   2. HILL.scene: the opening shot of "The hill ahead". Hold to push; let go and the stone rolls down. */

const HILL = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v) => Math.max(0, Math.min(1, v));

  /* ---------- the figure and the stone ---------- */

  // Seen from the side, s = body height. (x, y) is where the stone touches the ground.
  function person(c, x, y, s, slope, walk, pushing, color) {
    c.save();
    c.translate(x, y);
    c.rotate(slope);
    c.strokeStyle = c.fillStyle = color;
    c.lineCap = c.lineJoin = 'round';
    const limb = (w, ...points) => {
      c.lineWidth = w * s;
      c.beginPath();
      points.forEach(([u, v], i) => c[i ? 'lineTo' : 'moveTo'](u * s, -v * s));
      c.stroke();
    };
    const lean = pushing ? 0.36 : 0.06;
    const step = Math.sin(walk) * 0.2;
    const hip = [-1.18, 0.5];
    const neck = [hip[0] + lean, 1];
    [step, -step].forEach((k) => limb(0.12, hip, [-1.1 + k, 0.27], [-1.28 + k, 0.02]));
    limb(0.2, hip, neck);
    if (pushing) limb(0.09, neck, [-0.62, 0.78], [-0.44, 0.72]);
    else limb(0.09, neck, [neck[0] - 0.02, 0.74], [neck[0] + 0.05, 0.5]);
    c.beginPath();
    c.arc((neck[0] + lean * 0.3) * s, -1.19 * s, 0.13 * s, 0, 7);
    c.fill();
    c.restore();
  }

  function stone(c, x, y, r, spin, color) {
    c.save();
    c.translate(x, y - r);
    c.rotate(spin);
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < 40; i++) {
      const q = (i / 40) * 6.283;
      const k = r * (1 + 0.05 * Math.sin(3 * q) + 0.03 * Math.sin(7 * q + 1));
      c.lineTo(Math.cos(q) * k, Math.sin(q) * k);
    }
    c.fill();
    c.strokeStyle = 'rgba(0,0,0,.45)';
    c.lineWidth = r * 0.09;
    [0, 2, 4].forEach((a) => {
      c.beginPath();
      c.arc(r * 0.3 * Math.cos(a), r * 0.3 * Math.sin(a), r * 0.42, a, a + 1.5);
      c.stroke();
    });
    c.restore();
  }

  function clear(canvas) {
    const dpr = Math.min(2, devicePixelRatio);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); // setting the size also wipes the canvas
    canvas.height = Math.round(h * dpr);
    const c = canvas.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { c, w, h };
  }

  /* ---------- 1. the playhead ---------- */

  const bar = document.getElementById('playhead');
  let man = 0;  // where he stands, 0 to 1
  let rock = 0; // where the stone is, 0 to 1
  let fallen = false;
  let ticking = false;

  function drawBar() {
    const { c, w, h } = clear(bar);
    const X = (u) => 34 + (w - 50) * u;
    const Y = (u) => h - 9 - (h - 40) * u;
    c.strokeStyle = 'rgba(255,255,255,.26)';
    c.beginPath();
    c.moveTo(0, Y(0) + 0.5);
    c.lineTo(X(0), Y(0) + 0.5);
    c.lineTo(X(1), Y(1) + 0.5);
    c.stroke();
    person(c, X(man), Y(man), 17, Math.atan2(Y(1) - Y(0), X(1) - X(0)), X(man) * 0.16, !fallen, '#ece8df');
    stone(c, X(rock), Y(rock), 7, X(rock) / 7, '#ffe27a');
  }

  function moveBar() {
    const room = document.documentElement.scrollHeight - innerHeight;
    const goal = room > 40 ? clamp(scrollY / room) : 0;
    const ease = calm.matches ? 1 : 0.16;
    man += (goal - man) * ease;
    if (man > 0.99) fallen = true;
    if (fallen && man <= rock + 0.01 && goal < 0.9) fallen = false; // he has walked back down to it
    if (fallen) rock = calm.matches ? 0 : Math.max(0, rock - 0.004 - (1 - rock) * 0.03);
    else rock = man;
    drawBar();
    ticking = Math.abs(goal - man) > 0.0005 || (fallen && rock > 0);
    if (ticking) requestAnimationFrame(moveBar);
  }

  const wake = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(moveBar);
  };
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);

  /* ---------- 2. the scene ---------- */

  const TOP = 5; // length of the climb, in frame heights
  const past = (x) => Math.max(0, x - TOP);
  // Height of the slope at x. The shader repeats this formula.
  const ground = (x) => 0.34 * x + 0.03 * Math.sin(1.7 * x) + 0.012 * Math.sin(4.3 * x + 1) - 0.95 * past(x) * past(x) / (past(x) + 0.25);

  const SHADER = `precision highp float; uniform vec2 res; uniform float t,camX,camY,climb,top,ox;
    float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+17.1;a*=.5;}return s;}
    float ground(float x){float s=max(0.,x-top);return .34*x+.03*sin(1.7*x)+.012*sin(4.3*x+1.)-.95*s*s/(s+.25);}
    void main(){
      vec2 uv=gl_FragCoord.xy/res.y; float asp=res.x/res.y; vec2 p=vec2(uv.x-asp*ox,uv.y); float d=smoothstep(.3,1.,climb);
      vec3 col=mix(mix(vec3(.20,.36,.36),vec3(.03,.075,.10),uv.y),mix(vec3(.98,.55,.30),vec3(.16,.26,.32),smoothstep(.2,1.1,uv.y)),d);
      col+=(1.-d)*step(.997,hash(floor(uv*res.y/2.)))*smoothstep(.45,1.,uv.y)*.5;
      vec2 sun=vec2(.34*asp,mix(.80,.56,climb)); float r=length(p-sun);
      col=mix(col,mix(vec3(.78,.84,.80),vec3(1.,.90,.68),d),smoothstep(.060,.055,r)*.95); col+=exp(-r*4.5)*mix(vec3(.04,.08,.07),vec3(.42,.20,.05),d);
      vec3 mist=mix(vec3(.24,.42,.41),vec3(.86,.50,.33),d), ink=mix(vec3(.03,.075,.085),vec3(.10,.08,.10),d);
      for(int i=0;i<5;i++){ float k=float(i)/4.; float x=p.x+camX*mix(.05,.4,k)+float(i)*7.3;
        float ridge=pow(fbm(vec2(x*mix(1.5,1.05,k),float(i)*3.1)),1.6)*.85+.03*fbm(vec2(x*13.,float(i)));
        float y=uv.y-(mix(.46,.10,k)-climb*mix(.02,.30,k))-ridge; float body=smoothstep(.003,-.003,y); float dep=clamp(-y/mix(.30,.46,k),0.,1.);
        float drift=fbm(vec2(x*1.4+t*.02,uv.y*3.+float(i)));
        col=mix(col,mist,body*.2*smoothstep(.2,1.,dep)); col=mix(col,ink,body*mix(.35,.94,k)*(1.-smoothstep(.08,1.,dep+.5*(drift-.45)))); }
      float g=uv.y+camY-ground(p.x+camX)-.004*noise(vec2((p.x+camX)*60.,1.));
      col+=exp(-abs(g)*mix(60.,38.,d))*mix(vec3(.10,.17,.16),vec3(.40,.20,.07),d);
      col=mix(col,vec3(.004,.006,.007),smoothstep(.002,-.002,g)); gl_FragColor=vec4(col,1.); }`;

  function painter(canvas) {
    const gl = canvas.getContext('webgl');
    if (!gl) return () => {}; // no WebGL: the figure still climbs, on black
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, SHADER]].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.bindAttribLocation(program, 0, 'p');
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    let scale = 0.6;
    let pace = 16;
    let frames = 0;
    return (ms, values) => {
      // Slow graphics card: draw the landscape smaller until it keeps up.
      pace += (Math.min(ms, 100) - pace) * 0.08;
      if (++frames > 30 && pace > 22 && scale > 0.26) { scale *= 0.82; frames = 0; }
      const w = Math.round(canvas.clientWidth * scale);
      const h = Math.round(canvas.clientHeight * scale);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(gl.getUniformLocation(program, 'res'), w, h);
      Object.entries(values).forEach(([name, v]) => gl.uniform1f(gl.getUniformLocation(program, name), v));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  }

  const scene = (title, goal) => `
    <header class="scene hill">
      <canvas class="hill-sky"></canvas><canvas class="hill-man"></canvas>
      <div class="scene-title"><h1>${title}</h1></div>
      <p class="subtitle"><i class="hill-line" aria-live="polite"></i><span>${goal}</span></p>
      <button type="button" class="hill-push" aria-label="${L(UI.hillPush)}"></button>
    </header>`;

  // How many times this visitor has reached the top. localStorage throws when site data is blocked.
  const COUNT = 'stone-count';
  const readCount = () => { try { return Number(localStorage.getItem(COUNT)) || 0; } catch { return 0; } };
  const saveCount = (n) => { try { localStorage.setItem(COUNT, n); } catch {} };

  function mount() {
    const box = document.querySelector('.scene.hill');
    if (!box) return;
    const paint = painter(box.querySelector('.hill-sky'));
    const over = box.querySelector('.hill-man');
    const line = box.querySelector('.hill-line');
    const button = box.querySelector('.hill-push');
    let tops = readCount();
    let x = 0, rock = 0, speed = 0, last = 0, holding = false, summit = false, said = '';
    const say = (words) => { if (words !== said) { said = words; line.textContent = words; } };

    button.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary) return;
      button.setPointerCapture(e.pointerId);
      holding = true;
    });
    ['pointerup', 'pointercancel', 'blur', 'keyup'].forEach((name) => button.addEventListener(name, () => { holding = false; }));
    button.addEventListener('keydown', (e) => {
      if (e.code !== 'Space' && e.code !== 'Enter') return;
      e.preventDefault();
      holding = true;
    });
    button.addEventListener('contextmenu', (e) => e.preventDefault()); // a long press on a phone is a push

    function frame(now) {
      if (!box.isConnected) return; // left the page
      requestAnimationFrame(frame);
      const ms = now - last;
      last = now;
      if (box.getBoundingClientRect().bottom < 0) return;
      const dt = Math.min(0.05, ms / 1000);

      if (summit) { // the stone got away; he watches it, then walks down after it
        speed += dt;
        rock = Math.max(0, rock - speed * dt);
        if (speed > 2.6) x = Math.max(rock, x - 1.15 * dt);
        if (x <= rock) { summit = false; speed = 0; }
      } else if (holding) {
        speed = 0;
        x = rock = Math.min(TOP, x + 0.62 * dt);
        if (x === TOP) { summit = true; saveCount(++tops); }
      } else { // let go: it pushes him back down
        speed = x > 0 ? Math.min(1.6, speed + dt * 0.9) : 0;
        x = rock = Math.max(0, x - speed * dt);
      }
      if (summit) say(L(UI.epigraph));
      else if (x > 0.05) say(holding ? '' : L(UI.hillLetGo));
      else say(tops ? `${L(UI.hillPush)} ${L(UI.hillTops).replace('#', tops)}` : L(UI.hillPush));

      const { c, w, h } = clear(over);
      const ox = 0.4;
      const camY = ground(x) - 0.36;
      const climb = x / TOP;
      paint(ms, { t: calm.matches ? 0 : now / 1000, camX: x, camY, climb, top: TOP, ox });
      const X = (u) => (u - x) * h + w * ox;
      const Y = (u) => h - (ground(u) - camY) * h;
      const slope = -Math.atan2(ground(x + 0.05) - ground(x - 0.05), 0.1);
      person(c, X(x), Y(x), h * 0.105, slope * 0.6, x * 24, !summit, '#000');
      stone(c, X(rock), Y(rock), h * 0.05, rock / 0.05, climb > 0.6 ? '#2b2325' : '#4d5f5c');
    }
    requestAnimationFrame(frame);
  }

  return { scene, mount, wake };
})();
