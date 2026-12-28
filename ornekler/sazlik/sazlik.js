// Sazlık: örnek otel ve pansiyon sitesi. Sabah/akşam manzarası, takvim, boş oda ve fiyat hesabı, örnek rezervasyon formu.
(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)');

  // iPhone: iki parmakla büyütme kapalı (diğer telefonlarda CSS touch-action yeter)
  const telefon = matchMedia('(max-width: 1023px) and (pointer: coarse)');
  ['gesturestart', 'gesturechange'].forEach((o) => document.addEventListener(o, (e) => { if (telefon.matches) e.preventDefault(); }, { passive: false }));

  // ---------- manzara: sabah ya da akşam ----------
  $$('[data-vakit]').forEach((d) => d.addEventListener('click', () => {
    $('[data-giris]').classList.toggle('is-aksam', d.dataset.vakit === 'aksam');
    $$('[data-vakit]').forEach((x) => x.setAttribute('aria-pressed', x === d));
  }));

  // ---------- tarih yardımcıları (gün numarasıyla çalışır, saat farkından etkilenmez) ----------
  const GUN = 864e5, bugun = (() => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / GUN; })();
  const t = (n) => new Date(n * GUN), yaz = (n, s) => t(n).toLocaleDateString('tr-TR', { timeZone: 'UTC', ...s });
  const kisa = (n) => yaz(n, { day: 'numeric', month: 'long' }), uzun = (n) => yaz(n, { day: 'numeric', month: 'long', weekday: 'long' });
  const TL = (n) => `${n.toLocaleString('tr-TR')} TL`;

  // ---------- odalar: fiyat, hafta sonu farkı ve örnek doluluk (aynı gün hep aynı çıkar) ----------
  const ODA = { iskele: { ad: 'İskele odası', fiyat: 2900, kisi: 2 }, cati: { ad: 'Çatı odası', fiyat: 2400, kisi: 2 }, aile: { ad: 'Aile odası', fiyat: 3600, kisi: 3 } };
  const HAFTA_SONU = 400, SON = bugun + 180, ENCOK = 14, KEY = Object.keys(ODA);
  const hSonu = (n) => [5, 6].includes(t(n).getUTCDay());
  const gece = (o, n) => ODA[o].fiyat + (hSonu(n) ? HAFTA_SONU : 0);
  function dolu(o, n) { let h = Math.imul(Math.floor((n + KEY.indexOf(o) * 2) / 3) * 7 + KEY.indexOf(o) * 131, 2654435761) >>> 0; h ^= h >>> 15; return h % 100 < 30; }
  const uygun = (o) => ODA[o].kisi >= S.kisi;
  const bosMu = (o, a, b) => { for (let n = a; n < b; n++) if (dolu(o, n)) return false; return true; };
  const toplam = (o, a, b) => { let s = 0; for (let n = a; n < b; n++) s += gece(o, n); return s; };
  const S = { giris: null, cikis: null, kisi: 2, oda: null };
  { let n = bugun + 3; while (n < SON && !KEY.every((o) => bosMu(o, n, n + 2))) n++; S.giris = n; S.cikis = n + 2; } // açılışta üç odanın da boş olduğu iki gece

  function goster() {
    const { giris: a, cikis: b } = S, g = b - a;
    $('[data-y-giris]').textContent = yaz(a, { day: 'numeric', month: 'short', weekday: 'short' });
    $('[data-y-cikis]').textContent = yaz(b, { day: 'numeric', month: 'short', weekday: 'short' });
    $('[data-y-kisi]').textContent = `${S.kisi} kişi`;
    $('[data-kisi="-1"]').disabled = S.kisi === 1; $('[data-kisi="1"]').disabled = S.kisi === 3;
    let bos = 0;
    KEY.forEach((o) => {
      const k = $(`[data-oda="${o}"]`), f = $('[data-fiyat]', k), d = $('[data-durum]', k), s = $('[data-sec]', k);
      const sigar = uygun(o), acik = sigar && bosMu(o, a, b); if (acik) bos++;
      k.classList.toggle('is-dolu', !acik); k.classList.toggle('is-secili', S.oda === o && acik); s.removeAttribute('aria-pressed');
      if (acik) {
        f.innerHTML = `<b>${TL(toplam(o, a, b))}</b> <span>${g} gece, kahvaltı dahil</span>`;
        d.textContent = 'Seçtiğiniz tarihlerde boş'; s.textContent = S.oda === o ? 'Seçildi' : 'Bu odayı seçin'; s.setAttribute('aria-pressed', S.oda === o); s.dataset.tarih = '';
      } else if (sigar) {
        let ilk = a; while (ilk < SON && !bosMu(o, ilk, ilk + g)) ilk++; if (ilk >= SON) { ilk = bugun + 1; while (ilk < a && !bosMu(o, ilk, ilk + g)) ilk++; } // önce seçilen günden sonrası
        f.innerHTML = `<b>${TL(ODA[o].fiyat)}</b> <span>gecelik, kahvaltı dahil</span>`;
        d.textContent = `Bu tarihlerde dolu. En yakın ${g} gece: ${kisa(ilk)}`; s.textContent = `${kisa(ilk)} için bakın`; s.dataset.tarih = ilk;
      } else {
        f.innerHTML = `<b>${TL(ODA[o].fiyat)}</b> <span>gecelik, kahvaltı dahil</span>`;
        d.textContent = `Bu oda en çok ${ODA[o].kisi} kişilik`; s.textContent = `${ODA[o].kisi} kişi için bakın`; s.dataset.tarih = 'kisi';
      }
    });
    if (S.oda && (!uygun(S.oda) || !bosMu(S.oda, a, b))) S.oda = null;
    $('[data-ozet-satir]').textContent = `${kisa(a)} ile ${kisa(b)} arası, ${g} gece, ${S.kisi} kişi: ${bos ? `${bos} oda boş.` : 'boş oda yok. Başka bir tarih deneyin.'}`;
    fis();
  }

  function fis() {
    const { giris: a, cikis: b, oda: o } = S; $('[data-ayir]').hidden = !o; if (!o) return;
    let hs = 0; for (let n = a; n < b; n++) if (hSonu(n)) hs++;
    $('[data-fis]').innerHTML = [['Oda', ODA[o].ad], ['Giriş', `${uzun(a)}, 14.00`], ['Çıkış', `${uzun(b)}, 12.00`], ['Kişi', `${S.kisi} kişi`], [`${b - a} gece × ${TL(ODA[o].fiyat)}`, TL((b - a) * ODA[o].fiyat)], ...(hs ? [[`Hafta sonu farkı, ${hs} gece`, TL(hs * HAFTA_SONU)]] : []), ['Kahvaltı', 'Dahil'], ['Toplam', TL(toplam(o, a, b))]]
      .map(([x, y]) => `<div><dt>${x}</dt><dd>${y}</dd></div>`).join('');
    $('[data-not]').textContent = '';
  }
  const git = (el, odak) => { el.scrollIntoView({ behavior: azHareket.matches ? 'auto' : 'smooth', block: 'start' }); odak.focus({ preventScroll: true }); };

  $$('[data-kisi]').forEach((d) => d.addEventListener('click', () => { S.kisi = Math.min(3, Math.max(1, S.kisi + +d.dataset.kisi)); goster(); }));
  $('[data-ara]').addEventListener('submit', () => git($('#odalar'), $('#odalar-baslik')));
  $$('[data-oda]').forEach((k) => $('[data-sec]', k).addEventListener('click', (e) => {
    const r = e.currentTarget.dataset.tarih, o = k.dataset.oda;
    if (r === 'kisi') { S.kisi = ODA[o].kisi; return goster(); }
    if (r) { const g = S.cikis - S.giris; S.giris = +r; S.cikis = +r + g; return goster(); }
    S.oda = o; goster(); git($('[data-ayir]'), $('#ayir-baslik'));
  }));

  // ---------- takvim: giriş ve çıkış aynı pencerede ----------
  const T = $('[data-takvim]'), genis = matchMedia('(min-width: 760px)'); let hangi = 'giris', ay = 0, gG = null, gC = null, odak = null;
  const ayBasi = (k) => { const d = t(bugun); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + k, 1) / GUN; }, SONAY = 5;
  const hepsiDolu = (n) => KEY.filter(uygun).every((o) => dolu(o, n));
  const secilir = (n) => { if (n < bugun || n > SON) return false; if (hangi === 'giris') return !hepsiDolu(n); return n >= gG && n - gG <= ENCOK || n < gG && !hepsiDolu(n); }; // giriş günü de seçilebilir kalır, klavye odağı onda durur
  function ayCiz(k) {
    const b = ayBasi(k), son = ayBasi(k + 1), bos = (t(b).getUTCDay() + 6) % 7; let h = '';
    for (let n = b; n < son; n++) {
      const acik = secilir(n), sinif = [n === gG && 'is-uc is-ilk', n === gC && 'is-uc is-son', gG !== null && gC !== null && n > gG && n < gC && 'is-ara', gC === null && 'is-tek'].filter(Boolean).join(' ');
      const f = Math.min(...KEY.filter((o) => uygun(o) && !dolu(o, n)).map((o) => gece(o, n)));
      const ek = n < bugun ? '' : Number.isFinite(f) ? f.toLocaleString('tr-TR') : 'Dolu';
      h += `<button type="button" data-g="${n}" class="${sinif}" tabindex="-1"${acik ? '' : ' disabled'} aria-label="${uzun(n)}${n < bugun ? ', geçti' : ek === 'Dolu' ? ', dolu' : `, ${ek} liradan`}"${n === gG || n === gC ? ' aria-current="date"' : ''}${n === b ? ` style="grid-column:${bos + 1}"` : ''}><span>${t(n).getUTCDate()}</span><small>${ek}</small></button>`;
    }
    return `<section aria-label="${yaz(b, { month: 'long', year: 'numeric' })}"><h3>${yaz(b, { month: 'long', year: 'numeric' })}</h3><div class="gunadi" aria-hidden="true"><i>Pt</i><i>Sa</i><i>Ça</i><i>Pe</i><i>Cu</i><i>Ct</i><i>Pz</i></div><div class="gunler">${h}</div></section>`;
  }
  function takvimCiz(odakla) {
    const kac = genis.matches ? 2 : 1; ay = Math.max(0, Math.min(ay, SONAY - kac + 1));
    $('[data-aylar]').innerHTML = ayCiz(ay) + (kac === 2 ? ayCiz(ay + 1) : '');
    $('[data-t-ay="-1"]').disabled = ay === 0; $('[data-t-ay="1"]').disabled = ay >= SONAY - kac + 1;
    $('[data-t-baslik]').textContent = hangi === 'giris' ? 'Giriş gününüzü seçin' : 'Çıkış gününüzü seçin';
    $('[data-t-ozet]').textContent = gC === null ? (gG === null ? '' : `Giriş ${kisa(gG)}. Şimdi çıkış gününü seçin.`) : `${kisa(gG)} ile ${kisa(gC)} arası, ${gC - gG} gece`;
    $('[data-t-tamam]').disabled = gC === null;
    const acik = $$('[data-g]:not(:disabled)', T), h = acik.find((x) => +x.dataset.g === odak) || acik.find((x) => +x.dataset.g === gG) || acik[0];
    if (h) { h.tabIndex = 0; if (odakla) h.focus(); }
  }
  const ayBul = (n) => { const a = t(bugun), b = t(n); return (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth(); };
  $$('[data-ac]').forEach((d) => d.addEventListener('click', () => { hangi = d.dataset.ac; gG = S.giris; gC = S.cikis; odak = S[hangi]; ay = ayBul(gG); T.showModal(); takvimCiz(true); }));
  T.addEventListener('click', (e) => {
    if (e.target === T) return T.close();
    const g = e.target.closest('[data-g]'); if (!g) return; const n = +g.dataset.g; odak = n;
    if (hangi === 'cikis' && n > gG) { gC = n; } else { gG = n; gC = null; hangi = 'cikis'; }
    takvimCiz(true);
  });
  $$('[data-t-ay]').forEach((d) => d.addEventListener('click', () => { ay += +d.dataset.tAy; odak = null; takvimCiz(); if (d.disabled) $$('[data-t-ay]').find((x) => !x.disabled).focus(); }));
  T.addEventListener('keydown', (e) => {
    const g = e.target.closest('[data-g]'), y = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!g || !y) return; e.preventDefault();
    let n = +g.dataset.g + y; while (n >= bugun && n <= SON && !secilir(n)) n += Math.sign(y); if (n < bugun || n > SON) return;
    odak = n; const k = ayBul(n), kac = genis.matches ? 2 : 1; if (k < ay) ay = k; else if (k > ay + kac - 1) ay = k - kac + 1; takvimCiz(true);
  });
  $('[data-t-kapat]').addEventListener('click', () => T.close());
  $('[data-t-tamam]').addEventListener('click', () => { S.giris = gG; S.cikis = gC; goster(); T.close(); });
  genis.addEventListener('change', () => { if (T.open) takvimCiz(); });

  // ---------- örnek rezervasyon formu (hiçbir yere gönderilmez) ----------
  const form = $('[data-form]'), KURAL = { ad: (v) => v.trim().length > 2 ? '' : 'Adınızı ve soyadınızı yazın.', tel: (v) => v.replace(/\D/g, '').length >= 10 ? '' : 'Telefonunuzu alan koduyla yazın, örneğin 05xx xxx xx xx.' };
  const bak = (a) => { const i = form.elements[a], h = KURAL[a](i.value); $(`#h-${a}`).textContent = h; i.setAttribute('aria-invalid', !!h); return !h; };
  Object.keys(KURAL).forEach((a) => { const i = form.elements[a]; i.addEventListener('blur', () => { if (i.value) bak(a); }); i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') bak(a); }); });
  form.addEventListener('submit', () => {
    const yanlis = Object.keys(KURAL).filter((a) => !bak(a)); if (yanlis.length) { $('[data-not]').textContent = ''; return form.elements[yanlis[0]].focus(); }
    $('[data-not]').textContent = `${ODA[S.oda].ad}, ${kisa(S.giris)} ile ${kisa(S.cikis)} arası, ${TL(toplam(S.oda, S.giris, S.cikis))}. Bu bir örnek tasarım olduğu için oda ayrılmadı. Gerçek sitede bu istek WhatsApp ya da e-posta ile size gelir.`;
  });

  goster();
})();
