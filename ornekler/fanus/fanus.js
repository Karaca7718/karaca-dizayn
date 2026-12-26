// Nur Fanus: örnek portföy sitesi. Girişteki oda (isik.js), işler, iş penceresi ve örnek iletişim formu.
(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)'), duyur = (m) => { $('[data-duyuru]').textContent = m; };

  // iPhone: iki parmakla büyütme kapalı (diğer telefonlarda CSS touch-action yeter)
  const telefon = matchMedia('(max-width: 1023px) and (pointer: coarse)');
  ['gesturestart', 'gesturechange'].forEach((o) => document.addEventListener(o, (e) => { if (telefon.matches) e.preventDefault(); }, { passive: false }));

  // ---------- giriş: lambalar ----------
  (() => {
    const giris = $('[data-giris]'), sahne = $('[data-sahne]'), dugmeler = $$('[data-lamba]'), gun = $('[data-gun]'), hepsi = $('[data-hepsi]'), ADLAR = dugmeler.map((d) => d.textContent.trim());
    const yedek = () => sahne.insertAdjacentHTML('beforeend', '<picture><source media="(max-aspect-ratio: 1/1)" srcset="gorsel/tel-yedek.webp"><img class="yedek" src="gorsel/masa-yedek.webp" alt=""></picture>'); // WebGL yoksa hazır görsel
    const S = window.IsikSahnesi?.($('[data-tuval]'), sahne, (kutular) => kutular.forEach(([x, y, w, h], i) => { dugmeler[i].style.cssText = `left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%`; }), yedek);
    if (!S) { yedek(); return; }
    const yanik = [0, 0, 0, 0, 0], D = S.durum; let secili = 0, dongu = 0, once = 0, titre = 0;
    const sayfaTonu = () => { // son dokunulan lambanın rengi sayfanın zeminine hafifçe yansır
      if (yanik[secili]) document.documentElement.style.setProperty('--ton', `#${D.renk[secili]}`); else document.documentElement.style.setProperty('--ton', 'var(--alci)');
    };
    const kare = (t) => {
      const dt = Math.min(.05, (t - once) / 1000); once = t; let suruyor = false; titre = Math.max(0, titre - dt);
      yanik.forEach((h, i) => { const f = h - D.guc[i]; if (Math.abs(f) < .004) D.guc[i] = h; else { D.guc[i] += f * (1 - Math.exp(-dt * (h ? 9 : 13))); suruyor = true; } });
      if (titre) suruyor = true; D.kirpis = titre && Math.sin(t / 34) < -.2 ? .25 : 1; // tüp lamba yanarken göz kırpar
      S.ciz(); dongu = suruyor ? requestAnimationFrame(kare) : 0;
    };
    const oyna = () => { if (azHareket.matches) { yanik.forEach((h, i) => { D.guc[i] = h; }); S.ciz(); } else if (!dongu) { once = performance.now(); dongu = requestAnimationFrame(kare); } };
    const yaz = () => {
      dugmeler.forEach((d, i) => d.setAttribute('aria-pressed', String(!!yanik[i]))); const is = yanik.some(Boolean) ? 'söndürün' : 'yakın'; $('[data-hepsi-is]').textContent = is; hepsi.setAttribute('aria-label', `Hepsini ${is}`);
      $('[data-secili]').textContent = ADLAR[secili]; const r = $(`[name="renk"][value="${D.renk[secili]}"]`); if (r) r.checked = true; sayfaTonu();
    };
    const ayarla = (i, d) => { yanik[i] = d ? 1 : 0; if (i === 4 && d && !azHareket.matches) titre = .45; };
    dugmeler.forEach((d, i) => d.addEventListener('click', () => { baslangic = false; secili = i; ayarla(i, !yanik[i]); yaz(); oyna(); }));
    $$('[name="renk"]').forEach((r) => r.addEventListener('change', () => { baslangic = false; D.renk[secili] = r.value; ayarla(secili, 1); yaz(); oyna(); duyur(`${ADLAR[secili]}: ${r.parentElement.textContent.trim()}`); }));
    hepsi.addEventListener('click', () => { baslangic = false; const ac = !yanik.some(Boolean); yanik.forEach((_, i) => ayarla(i, ac)); yaz(); oyna(); });
    const gunYaz = () => { D.gun = gun.value / 100; gun.setAttribute('aria-valuetext', `%${gun.value} gün ışığı`); S.ciz(); };
    gun.addEventListener('input', gunYaz); gunYaz();
    let baslangic = true;
    S.hazir.then(async () => { // açılış: lambalar sırayla yanar
      giris.classList.add('is-hazir'); $('[data-lambalar]').hidden = false; $('[data-pano]').hidden = false;
      for (const i of [3, 0, 2, 1, 4]) { if (!baslangic) break; ayarla(i, 1); yaz(); oyna(); if (!azHareket.matches) await new Promise((t) => setTimeout(t, 260)); }
    });
  })();

  // ---------- işler: ekrana girince sırayla yanar; düğmesi söndürür, böylece gündüz hâli de görülür ----------
  const isler = $$('[data-is]');
  const yak = (is, d) => { is.classList.toggle('is-yanik', d); $('[data-salter]', is).setAttribute('aria-pressed', String(d)); };
  const goz = new IntersectionObserver((l) => l.filter((e) => e.isIntersecting).forEach((e, i) => { goz.unobserve(e.target); setTimeout(() => yak(e.target, true), azHareket.matches ? 0 : 150 + i * 220); }), { threshold: .45 });
  isler.forEach((is) => {
    const s = $('[data-salter]', is); s.hidden = false; yak(is, false); goz.observe(is);
    s.addEventListener('click', () => { goz.unobserve(is); yak(is, !is.classList.contains('is-yanik')); });
    $('[data-ac]', is).addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey || !pencere.showModal) return; e.preventDefault(); ac(isler.indexOf(is)); });
  });

  // ---------- iş penceresi ----------
  const pencere = $('[data-pencere]'), kutu = $('[data-kutu]'), psahne = kutu.parentElement, pIsik = $('[data-p-isik]'), pCizim = $('[data-p-cizim]'); let simdi = 0, acan = null;
  const isikYaz = (d) => { psahne.classList.toggle('is-yanik', d); pIsik.setAttribute('aria-pressed', String(d)); }, cizimYaz = (d) => { psahne.classList.toggle('is-cizim', d); pCizim.setAttribute('aria-pressed', String(d)); };
  function doldur(i) {
    simdi = (i + isler.length) % isler.length; const is = isler[simdi], ad = $('h3', is).textContent;
    kutu.classList.toggle('is-uzun', is.dataset.is === 'damla'); cizimYaz(false); isikYaz(false);
    kutu.replaceChildren(...$$('.is__resim img', is).map((g, n) => { const y = new Image(); y.src = g.getAttribute('src'); y.alt = n ? '' : g.alt; y.draggable = false; if (n) y.className = 'pencere__gece'; return y; }), $('[data-cizim]', is).content.cloneNode(true));
    $('[data-p-ad]').textContent = ad; $('[data-p-tur]').textContent = $('.is__alt p', is).textContent; $('[data-p-detay]').replaceChildren(...[...$('[data-detay]', is).children].map((e) => e.cloneNode(true)));
    pencere.scrollTop = 0; $('.pencere__yazi').scrollTop = 0; requestAnimationFrame(() => requestAnimationFrame(() => isikYaz(true)));
  }
  function ac(i) { acan = $('[data-ac]', isler[i]); doldur(i); pencere.showModal(); document.documentElement.style.overflow = 'hidden'; $('[data-p-ad]').focus({ preventScroll: true }); }
  pencere.addEventListener('close', () => { document.documentElement.style.overflow = ''; acan?.focus({ preventScroll: true }); });
  pencere.addEventListener('click', (e) => { if (e.target === pencere) { const k = pencere.getBoundingClientRect(); if (e.clientX < k.left || e.clientX > k.right || e.clientY < k.top || e.clientY > k.bottom) pencere.close(); } });
  $('[data-p-kapat]').addEventListener('click', () => pencere.close());
  pIsik.addEventListener('click', () => { const d = psahne.classList.contains('is-cizim') || !psahne.classList.contains('is-yanik'); cizimYaz(false); isikYaz(d); });
  pCizim.addEventListener('click', () => { const d = !psahne.classList.contains('is-cizim'); cizimYaz(d); isikYaz(!d); });
  const gez = (y) => () => { doldur(simdi + y); $('[data-p-ad]').focus({ preventScroll: true }); };
  $('[data-p-once]').addEventListener('click', gez(-1)); $('[data-p-sonra]').addEventListener('click', gez(1));
  pencere.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') gez(1)(); if (e.key === 'ArrowLeft') gez(-1)(); });

  // ---------- örnek form (hiçbir yere gönderilmez) ----------
  const form = $('[data-form]'), alanlar = ['ad', 'eposta', 'mesaj'].map((n) => form.elements[n]), not = $('[data-not]');
  const HATA = { ad: 'Adınızı yazın.', eposta: 'E-posta adresinizi ad@site.com gibi yazın.', mesaj: 'Birkaç kelimeyle yeri anlatın.' };
  const gecerli = (a) => a.value.trim() && a.checkValidity(), hataYaz = (a) => { const k = !gecerli(a); a.setAttribute('aria-invalid', String(k)); $(`#h-${a.name}`).textContent = k ? HATA[a.name] : ''; return k; };
  const doluluk = () => { const m = Math.min(1, alanlar[2].value.trim().length / 60); $('[data-yaz]').style.setProperty('--dolu', ((form.elements.yer.value ? .2 : 0) + (gecerli(alanlar[0]) ? .2 : 0) + (gecerli(alanlar[1]) ? .2 : 0) + m * .4).toFixed(2)); };
  form.addEventListener('input', (e) => { not.textContent = ''; if (e.target.getAttribute('aria-invalid') === 'true') hataYaz(e.target); doluluk(); });
  form.addEventListener('submit', () => {
    const k = alanlar.filter(hataYaz); if (k.length) { k[0].focus(); not.textContent = ''; return; }
    $('[data-yaz]').style.setProperty('--dolu', 1); not.textContent = 'Lamba yandı. Bu bir örnek tasarım olduğu için mesajınız gönderilmedi; gerçek sitede e-posta ya da WhatsApp ile tasarımcıya gider.';
  });
})();
