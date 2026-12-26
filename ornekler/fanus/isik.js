// Nur Fanus: ışığı gerçekten karıştıran sahne (WebGL).
// Oda bir kez gün ışığıyla, bir kez de her lamba tek başına yanarken çizildi. Işık toplandığı için
// bu altı görsel, seçilen renk ve parlaklıkla çarpılıp toplanınca gölgeler ve yansımalar doğru çıkar.
window.IsikSahnesi = (() => {
  // en, boy: görselin sahnedeki ölçüsü; odak: ekranda hep görünmesi gereken alan (sol, üst, en, boy; 0-1); kutu: lambaların yeri (sol, üst, en, boy)
  const PLAN = {
    masa: { oran: 2, odak: [.085, .02, .83, .95], kutu: [[.5941, .0484, .1075, .2849], [.7776, .6762, .1335, .2669], [.7473, .2021, .133, .266], [.1157, .121, .0907, .347], [.089, .6922, .1335, .2509]] },
    tel: { oran: .75, odak: [.155, .1, .7, .77], kutu: [[.7087, .3187, .1318, .1428], [.4162, .6964, .1816, .1336], [.6283, .2035, .1664, .1248], [.2074, .6542, .1394, .1751], [.6428, .7064, .1742, .1228]] },
  };
  const TEPE = 'attribute vec2 p; varying vec2 v; uniform vec4 k; void main() { v = k.xy + (p * .5 + .5) * k.zw; gl_Position = vec4(p, 0., 1.); }';
  const BOYA = `precision highp float; varying vec2 v; uniform sampler2D g, a, b, c, d, e; uniform vec3 G, A, B, C, D, E;
    vec3 ac(sampler2D t, vec3 r) { return pow(texture2D(t, v).r, 2.4) * r; }
    float kum(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec3 x = ac(g, G) + ac(a, A) + ac(b, B) + ac(c, C) + ac(d, D) + ac(e, E);
      float L = max(x.r, max(x.g, x.b)); if (L > .7) x *= (.7 + .3 * (1. - exp(-(L - .7) / .3))) / L;
      x = mix(x, vec3(1.), (1. - exp(-pow(max(L - .7, 0.), 2.) * .2)) * .85);
      x = mix(x * 12.92, 1.055 * pow(max(x, vec3(1e-6)), vec3(1. / 2.4)) - .055, step(.0031308, x));
      gl_FragColor = vec4(x + (kum(gl_FragCoord.xy) - .5) / 255. * 1.6, 1.);
    }`;
  const dogrusal = (h) => [0, 2, 4].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; });

  return function kur(tuval, sahne, yerlesti, olmadi) {
    const gl = tuval.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return null;
    const golge = (t, s) => { const g = gl.createShader(t); gl.shaderSource(g, s); gl.compileShader(g); return g; };
    let u = {}, dokular = {}, plan = '', istenen = '', kare = 0, kopuk = false;
    const durum = { gun: .12, kirpis: 1, guc: [0, 0, 0, 0, 0], renk: ['ffb14a', 'ff5236', '4a5cff', 'ff6fae', '37c98b'] };
    function hazirla() {
      const pr = gl.createProgram(); gl.attachShader(pr, golge(gl.VERTEX_SHADER, TEPE)); gl.attachShader(pr, golge(gl.FRAGMENT_SHADER, BOYA)); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
      gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
      u = {}; [...'kgabcdeGABCDE'].forEach((n) => { u[n] = gl.getUniformLocation(pr, n); }); [...'gabcde'].forEach((n, i) => gl.uniform1i(u[n], i)); dokular = {}; return true;
    }
    if (!hazirla()) return null;
    const doku = (r) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, r);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, d]) => gl.texParameteri(gl.TEXTURE_2D, k, d)); return t; };
    const resim = (y) => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}).then(() => ok(i)) : ok(i)); i.onerror = no; i.src = y; });
    async function yukle(ad) {
      if (!dokular[ad]) { const l = await Promise.all(['gun', 1, 2, 3, 4, 5].map((n) => resim(`gorsel/${ad}-${n}.webp`))); if (kopuk) return; dokular[ad] = l.map(doku); }
      if (istenen === ad) { plan = ad; yerlestir(); }
    }
    let kirp = [0, 0, 1, 1];
    function yerlestir() {
      const W = sahne.clientWidth, H = sahne.clientHeight; if (!W || !H) return;
      const ad = W / H < 1.15 ? 'tel' : 'masa', dpr = Math.min(2, devicePixelRatio || 1); if (istenen !== ad) { istenen = ad; yukle(ad).catch(() => { if (!plan) olmadi(); }); }
      if (tuval.width !== Math.round(W * dpr) || tuval.height !== Math.round(H * dpr)) { tuval.width = Math.round(W * dpr); tuval.height = Math.round(H * dpr); }
      const P = PLAN[plan || ad], [ox, oy, ow, oh] = P.odak; // görselin boyu 1, eni P.oran birim
      // Çok geniş ekranda görselin kenarı uzatılır (duvar ve raflar yatay sürdüğü için belli olmaz), böylece raf alttan kesilmez
      const birim = Math.max(H, Math.min(W / (ow * P.oran), H / oh)), kw = W / birim / P.oran, kh = H / birim, orta = (a, b, k) => (k > 1 ? a + b / 2 - k / 2 : Math.min(1 - k, Math.max(0, a + b / 2 - k / 2)));
      kirp = [orta(ox, ow, kw), orta(oy, oh, kh), kw, kh];
      yerlesti(P.kutu.map(([x, y, w, h]) => [(x - kirp[0]) / kw, (y - kirp[1]) / kh, w / kw, h / kh])); ciz();
    }
    function ciz() { if (!kare) kare = requestAnimationFrame(() => { kare = 0; cizSimdi(); }); }
    function cizSimdi() {
      const D = dokular[plan]; if (!D || kopuk) return;
      gl.viewport(0, 0, tuval.width, tuval.height); D.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
      gl.uniform4f(u.k, kirp[0], 1 - kirp[1] - kirp[3], kirp[2], kirp[3]);
      const n = durum.gun, s = n * n * .95 + .02 + n * .3, k = Math.min(1, n * 1.5), g = [.62 + .38 * k, .75 + .235 * k, 1.04 - .08 * k].map((q) => q * s * 1.7 * 1.1); gl.uniform3fv(u.G, g);
      durum.guc.forEach((q, i) => gl.uniform3fv(u['ABCDE'[i]], dogrusal(durum.renk[i]).map((r) => r * q * (i === 4 ? durum.kirpis : 1) * 3.1 * 1.1 * (1 - n * .5))));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    tuval.addEventListener('webglcontextlost', (e) => { e.preventDefault(); kopuk = true; });
    tuval.addEventListener('webglcontextrestored', () => { kopuk = false; plan = ''; istenen = ''; if (hazirla()) yerlestir(); });
    new ResizeObserver(yerlestir).observe(sahne);
    return { durum, ciz, hazir: new Promise((ok) => { const b = setInterval(() => { if (plan) { clearInterval(b); ok(); } }, 40); }) };
  };
})();
