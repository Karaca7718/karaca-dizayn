// Nur Fanus: örnek portföy sitesi. Girişteki lamba, işler, iş penceresi ve örnek iletişim formu.
(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)'), duyur = (m) => { $('[data-duyuru]').textContent = m; };

  // iPhone: iki parmakla büyütme kapalı (diğer telefonlarda CSS touch-action yeter)
  const telefon = matchMedia('(max-width: 1023px) and (pointer: coarse)');
  ['gesturestart', 'gesturechange'].forEach((o) => document.addEventListener(o, (e) => { if (telefon.matches) e.preventDefault(); }, { passive: false }));

  // ---------- giriş: masanın üstündeki lamba açılışta yanar, dokununca söner ----------
  (() => {
    const giris = $('[data-giris]'), lamba = $('[data-lamba]'), gorsel = $('[data-oda]'), acik = $('[data-oda-acik]'); let dokundu = false;
    // Lambanın fotoğraftaki yeri (oran): [görselin oranı, orta x, orta y, en, boy, yaslama x, yaslama y]; CSS'teki object-position ile aynı
    const YER = { genis: [2400 / 1440, .7655, .32, .106, .27, .78, .42], dik: [1200 / 1320, .5, .378, .144, .2, .5, .58] }, dik = matchMedia('(max-aspect-ratio: 1/1)');
    const yerlestir = () => {
      const [o, x, y, w, h, px, py] = dik.matches ? YER.dik : YER.genis, W = gorsel.clientWidth, H = gorsel.clientHeight, gw = Math.max(W, H * o), gh = gw / o;
      lamba.style.cssText = `left:${(W - gw) * px + (x - w / 2) * gw}px;top:${(H - gh) * py + (y - h / 2) * gh}px;width:${w * gw}px;height:${h * gh}px`;
    };
    const yakSondur = (d) => { giris.classList.toggle('is-yanik', d); lamba.setAttribute('aria-pressed', String(d)); $('[data-lamba-is]').textContent = d ? 'Işığı kapatın' : 'Işığı açın'; };
    yakSondur(false); lamba.hidden = false; new ResizeObserver(yerlestir).observe(gorsel);
    lamba.addEventListener('click', () => { dokundu = true; yakSondur(!giris.classList.contains('is-yanik')); });
    Promise.allSettled([gorsel.decode(), acik.decode()]).then(() => setTimeout(() => { if (!dokundu) yakSondur(true); }, azHareket.matches ? 0 : 650));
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
