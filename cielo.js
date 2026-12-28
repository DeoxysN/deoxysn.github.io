/* Fondo: el cielo se pinta una vez; solo se redibujan las estrellas que parpadean y las que pasan. */
const Cielo = (() => {
  const R = Math.random, A = document.getElementById('cielo'), F = document.getElementById('fugaces');
  const q = A.getContext('2d'), x = F.getContext('2d');
  const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const gs = () => (R() + R() + R() + R() - 2) * 1.2;
  const fijas = Array.from({ length: 4200 }, (_, i) => { const X = R(); return [X, i % 2 ? R() : .8 - .6 * X + gs() * .2, .35 + .95 * R() ** 4, .25 + .7 * R(), R() > .75 ? '#a9dcff' : '#fff']; });
  const vivas = Array.from({ length: 54 }, () => [R(), R(), 2.5 + R() ** 3 * 10, R() * 6.3, .5 + R() * 1.8]);
  let W = 0, H = 0, M = [], t = 0, sig = 2 + R(), doble = 0, ult = 0, sucio = true, pausas = new Set(), marcha = false;
  const movil = () => W < 760;
  const entre = (a, b) => a + R() * (b - a);
  function espera() { const c = DATOS.estelas[movil() ? 'movil' : 'pc'], k = R(); return k < .1 ? entre(c.minimo, c.normal[0]) : k < .9 ? entre(...c.normal) : entre(c.normal[1], c.maximo); }
  function pintar() {
    W = A.clientWidth; H = A.clientHeight; if (!W || !H) return;
    const d = Math.min(devicePixelRatio || 1, 2), e = Math.min(d, 1.5);
    A.width = W * d; A.height = H * d; F.width = W * e; F.height = H * e; q.setTransform(d, 0, 0, d, 0, 0); x.setTransform(e, 0, 0, e, 0, 0);
    const g = q.createLinearGradient(0, 0, W * .35, H); g.addColorStop(0, '#040a2b'); g.addColorStop(.45, '#0a1f63'); g.addColorStop(1, '#1746a0');
    q.globalAlpha = 1; q.fillStyle = g; q.fillRect(0, 0, W, H);
    const n = Math.min(fijas.length, W * H / 380);
    for (let i = 0; i < n; i++) { const s = fijas[i]; q.globalAlpha = s[3]; q.fillStyle = s[4]; q.beginPath(); q.arc(s[0] * W, s[1] * H, s[2], 0, 7); q.fill(); }
    M = []; sucio = true; dibujar();
  }
  function brillo(X, Y, r, a) { if (a <= 0) return; x.globalAlpha = a * .2; x.fillStyle = '#8fd3ff'; x.beginPath(); x.arc(X, Y, r * .75, 0, 7); x.fill(); x.globalAlpha = a; x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const g = i * Math.PI / 4, k = i % 2 ? r * .13 : r; x.lineTo(X + Math.cos(g) * k, Y + Math.sin(g) * k); } x.fill(); }
  /* Cada estela va de izquierda a derecha haciendo un arco o una S; de vez en cuando, un rizo. */
  function nace() {
    const tam = (DATOS.estelas.tamano || 1) * (movil() ? .75 : 1);
    const z = R() ** 3, dur = 1.8 + R() * 2, v = Math.max(W, 520) * (.32 + .28 * R()) * (1 - .25 * z), lado = R() < .5 ? 1 : -1, k = R();
    const giro = lado * (.7 + R() * 1.2), base = gs() * .16, rizo = k > .95, ese = !rizo && k > .55, fase = (R() - .5) * .16;
    const rumbo = rizo ? u => base + lado * Math.PI * 2 * Math.min(1, Math.max(0, (u - .3 - fase) / .4))
      : ese ? u => base + giro * .62 * Math.cos((u + fase) * Math.PI * 2)
      : u => base - giro / 2 + giro * Math.min(1, Math.max(0, u + fase)) ** (.8 + .4 * z);
    let X = 0, Y = 0, arriba = 0, abajo = 0; for (let i = 0; i < 40; i++) { const g = rumbo(i / 40); X += Math.cos(g) * v * dur / 40; Y += Math.sin(g) * v * dur / 40; arriba = Math.min(arriba, Y); abajo = Math.max(abajo, Y); }
    M.push({ x: entre(-.12 * W, Math.max(.05 * W, W * 1.02 - X)), y: entre(.04 * H, .96 * H) - (arriba + abajo) / 2, rumbo, v, age: 0, dur, w: (1.7 + z * 3.6) * tam, r: (10 + z * 16) * tam, cola: 1.5 + R() * 1.2, br: .5 + .5 * Math.max(z, R() * .8), pk: .25 + R() * .4, col: R() < .7 ? '169,226,255' : R() < .5 ? '255,255,255' : '143,180,255', p: [] });
  }
  function paso(dt) {
    t += dt; sig -= dt;
    if (doble > 0 && (doble -= dt) <= 0) nace();
    if (sig <= 0) { nace(); if (R() < 1 / 15) doble = entre(.2, 1.4); sig = espera(); }
    for (const m of M) {
      m.age += dt;
      if (m.age < m.dur) { const u = m.age / m.dur, g = m.rumbo(u); m.x += Math.cos(g) * m.v * dt; m.y += Math.sin(g) * m.v * dt; m.e = m.br * (u < m.pk ? (u / m.pk) ** .8 : ((1 - u) / (1 - m.pk)) ** .7); m.p.push([m.x, m.y, m.age, m.e]); }
      while (m.p.length && m.age - m.p[0][2] > m.cola) m.p.shift();
    }
    M = M.filter(m => m.age < m.dur + m.cola);
  }
  /* La estela es una sola cinta que se afina y se apaga hacia la cola. */
  function estela(m) {
    const p = m.p, n = p.length; if (n < 3) return;
    const a = p[0], b = p[n - 1], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy; if (l2 < 4) return;
    const g = x.createLinearGradient(a[0], a[1], b[0], b[1]), vida = q => Math.max(0, 1 - (m.age - q[2]) / m.cola);
    for (let i = 0, o = 0; i <= 10; i++) { const q = p[Math.round(i / 10 * (n - 1))], k = vida(q); o = Math.min(1, Math.max(o, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / l2)); g.addColorStop(o, `rgba(${m.col},${Math.min(1, k * k * q[3]).toFixed(3)})`); }
    x.fillStyle = g;
    for (const [ancho, alfa] of [[3.2, .1], [2, .16], [1, 1]]) {
      const izq = [], der = [];
      for (let i = 0; i < n; i++) { const u = p[Math.max(0, i - 1)], v = p[Math.min(n - 1, i + 1)], h = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, w = m.w * ancho * vida(p[i]), nx = -(v[1] - u[1]) / h * w, ny = (v[0] - u[0]) / h * w; izq.push([p[i][0] + nx, p[i][1] + ny]); der.push([p[i][0] - nx, p[i][1] - ny]); }
      x.globalAlpha = alfa; x.beginPath(); for (const q of izq.concat(der.reverse())) x.lineTo(q[0], q[1]); x.fill();
    }
  }
  function dibujar() {
    const n = movil() ? 20 : vivas.length;
    if (M.length || sucio) x.clearRect(0, 0, W, H); else for (let i = 0; i < n; i++) { const s = vivas[i], r = s[2] + 2; x.clearRect(s[0] * W - r, s[1] * H - r, r * 2, r * 2); }
    sucio = M.length > 0;
    for (let i = 0; i < n; i++) { const s = vivas[i], k = Math.sin(t * s[4] + s[3]); brillo(s[0] * W, s[1] * H, s[2] * (.8 + .2 * k), .6 + .4 * k); }
    for (const m of M) {
      estela(m);
      if (m.age < m.dur) brillo(m.x, m.y, m.r, m.e);
    }
    x.globalAlpha = 1;
  }
  function bucle(ts) { if (!marcha) return; requestAnimationFrame(bucle); if (ts - ult < (M.length ? 15 : 80)) return; const dt = Math.min(.1, (ts - ult) / 1000); ult = ts; paso(dt); dibujar(); }
  function pausa(motivo, si) { si ? pausas.add(motivo) : pausas.delete(motivo); const v = !pausas.size; if (v && !marcha) { marcha = true; ult = performance.now(); requestAnimationFrame(bucle); } else if (!v) marcha = false; }
  pintar();
  new ResizeObserver(() => { if (A.clientWidth !== W || Math.abs(A.clientHeight - H) > 2) pintar(); }).observe(A);
  pausa('persona', leer('fondo') === 'parado');   // arranca siempre animado, salvo que esa persona lo parara antes
  return { pausa, espera, nace, activo: () => marcha, estado: () => ({ sig, M: M.length }) };
})();
