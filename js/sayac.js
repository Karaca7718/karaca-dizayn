/* Ziyaretçi sayacı: Vercel Web Analytics (çerez kullanmaz).
   Sayılmayanlar: "Bu tarayıcıyı sayma" diyenler (Çerez Politikası sayfasındaki düğme),
   tarayıcısından "beni izleme" sinyali gelenler, yerel deneme ve başka sayfaya gömülü görünümler.
   Bu dosyanın davranışı değişirse KVKK, gizlilik ve çerez metinlerini de güncelleyin. */
(function () {
  'use strict';
  var ANAHTAR = 'sayma';
  function kapali() { try { return localStorage.getItem(ANAHTAR) === '1'; } catch (e) { return false; } }

  // Çerez Politikası'ndaki aç/kapat düğmesi
  function dugmeKur() {
    var d = document.querySelector('[data-sayac]');
    if (!d) return;
    var durum = document.querySelector('[data-sayac-durum]');
    function yaz() {
      var k = kapali();
      d.textContent = d.getAttribute(k ? 'data-say' : 'data-sayma');
      if (durum) durum.textContent = durum.getAttribute(k ? 'data-kapali' : 'data-acik');
    }
    d.addEventListener('click', function () {
      try { if (kapali()) localStorage.removeItem(ANAHTAR); else localStorage.setItem(ANAHTAR, '1'); }
      catch (e) { if (durum) durum.textContent = durum.getAttribute('data-hata'); return; }
      yaz();
    });
    yaz();
    d.hidden = false;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dugmeKur); else dugmeKur();

  if (kapali() || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  if (window.top !== window || /^(localhost|127\.|\[)|\.github\.io$/.test(location.hostname)) return;

  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', function (olay) {
    if (kapali()) return null;
    // Adresteki ek bilgiler gönderilmez; yalnızca paylaşım etiketleri (utm_...) kalır
    try {
      var u = new URL(olay.url), kalan = new URLSearchParams();
      u.searchParams.forEach(function (deger, ad) { if (/^utm_/.test(ad)) kalan.append(ad, deger); });
      u.search = kalan.toString(); u.hash = '';
      olay.url = u.toString();
    } catch (e) {}
    return olay;
  });
  var s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
})();
