---
layout: yasal
lang: tr
ceviri: /en/cookie-policy/
title: Çerez Politikası
kisa_ad: Çerez Politikası
sira: 2
permalink: /cerez-politikasi/
guncelleme: 30 Aralık 2026
aciklama: Bu sitede çerez ve benzeri tarayıcı depolama teknolojilerinin nasıl kullanıldığına dair bilgiler.
---
{%- assign eposta = site.data.iletisim.eposta -%}

Bu politika, **{{ site.url | remove: "https://" }}** adresindeki sitede ("Site") çerezlerin ve benzeri tarayıcı depolama teknolojilerinin nasıl kullanıldığını açıklar.

## Kısaca

- Site **çerez kullanmaz**.
- Reklam, sosyal medya eklentisi ya da sizi siteler arasında takip eden hiçbir araç yoktur.
- Siteye kaç kişinin girdiği **çerez kullanılmadan ve kimliğiniz belirlenmeden** sayılır. İstemezseniz [aşağıdaki düğmeyle](#sayac) kapatabilirsiniz.
- Açık veya koyu tema seçiminiz, **siz tema düğmesine bastığınızda** tarayıcınızda saklanır. Teklif formunda yarım kalan yazınız da sekme açık kaldığı sürece kendi tarayıcınızda durur.
- Bu yüzden sitede çerez onay penceresi gösterilmez.

## Çerez nedir?

Çerezler, ziyaret ettiğiniz web sitelerinin tarayıcınıza kaydettiği küçük metin dosyalarıdır. Siteler bunları oturumunuzu açık tutmak, tercihlerinizi hatırlamak, ziyaretçi istatistikleri toplamak veya reklam göstermek gibi amaçlarla kullanabilir. Tarayıcının "yerel depolama" (localStorage) alanı da benzer bir teknolojidir.

## Sitede kullanılanlar

| Ad | Tür | Ne işe yarar | Ne kadar kalır |
|---|---|---|---|
| `tema` | Yerel depolama (localStorage) | Seçtiğiniz temayı (açık/koyu) hatırlar; değeri yalnızca `acik` ya da `koyu` olur | Siz tarayıcınızdan silene kadar |
| `sayma` | Yerel depolama (localStorage) | Ziyaretçi sayacını kapattığınızı hatırlar; değeri yalnızca `1` olur | Siz sayacı yeniden açana ya da tarayıcınızdan silene kadar |

Bu kayıtlar yalnızca sizin tarayıcınızda durur, bana ya da başka birine gönderilmez ve kimliğinizi belirleyen bir bilgi içermez. İlgili düğmeye hiç basmazsanız oluşturulmaz. Tamamen sizin isteğinizle oluşan bu işlevsel kayıtlar için ayrıca onay istenmez.

Site ayrıca sayfanın en güncel sürümünü kendiliğinden yükleyebilmek için tarayıcınızın oturum depolamasına (sessionStorage) kısa süreliğine bir sürüm numarası yazar; dil değiştirdiğinizde de geçiş animasyonu için bir saniyeden kısa süreliğine bir kayıt tutulur. Bu kayıtlar kişisel veri içermez ve sekmeyi kapattığınızda silinir.

Teklif formuna yazmaya başladığınızda, sayfa yenilenirse yazdıklarınız kaybolmasın diye mesajınız ile seçtiğiniz hizmet ve paket oturum depolamasında (`teklif-taslak`) tutulur. Adınız ve e-posta adresiniz bu kayda yazılmaz. Kayıt yalnızca sizin tarayıcınızda durur; formu gönderdiğinizde ya da sekmeyi kapattığınızda silinir.

## Ziyaretçi sayacı
{: #sayac}

Siteye kaç kişinin girdiğini ve hangi sayfaların okunduğunu görebilmek için, sitenin barındırıldığı Vercel'in **Web Analytics** hizmeti kullanılır. Bu hizmet tarayıcınıza çerez yazmaz. Ziyaretçiler, tarayıcının gönderdiği istekten üretilen ve 24 saat sonra silinen bir kodla sayılır; bu kod sizi başka sitelerde takip etmek için kullanılamaz.

- **Kaydedilenler:** açılan sayfa, tarih ve saat, geldiğiniz site (örneğin Google), yaklaşık konum (ülke, bölge, şehir), cihaz türü, işletim sistemi ve tarayıcı.
- **Kaydedilmeyenler:** adınız, e-posta adresiniz, forma yazdıklarınız ve IP adresiniz istatistiklerde yer almaz.
- Tarayıcınız "beni izleme" (Do Not Track ya da Global Privacy Control) sinyali gönderiyorsa sayılmazsınız.

<p class="sayac-ayar"><button class="lg-btn" type="button" data-sayac data-sayma="Bu tarayıcıyı sayma" data-say="Bu tarayıcıyı yeniden say" hidden>Bu tarayıcıyı sayma</button> <span role="status" data-sayac-durum data-acik="Sayaç bu tarayıcıda açık." data-kapali="Sayaç bu tarayıcıda kapalı, ziyaretleriniz sayılmıyor." data-hata="Tarayıcınız bu tercihi saklamaya izin vermiyor."></span></p>

## Üçüncü taraflar

- **Yazı tipleri ve diğer dosyalar** sitenin kendi sunucusundan yüklenir. Sayfayı açtığınızda Google Fonts gibi üçüncü taraf hizmetlere istek gönderilmez.
- **İletişim formu:** "Ücretsiz teklif iste" düğmesine bastığınızda mesajınız Web3Forms (web3forms.com) hizmetine iletilir. Tarayıcınızda JavaScript kapalıysa form Web3Forms'a gönderilir ve sizi yeniden bu siteye yönlendirir. Bu sırada Web3Forms kendi çerezlerini kullanabilir.
- **Dış bağlantılar:** GitHub, Instagram, Oyunhane ve Lazer Bahçesi gibi sitelere verilen bağlantılara tıkladığınızda, o sitelerin kendi çerez ve gizlilik politikaları geçerli olur.
- **Yönetim paneli** (/admin) yalnızca site sahibinin kullanımı içindir. Ziyaretçiler için herhangi bir kayıt oluşturmaz.

## Tercihlerinizi nasıl silebilirsiniz?

Tema tercihinizi silmek için tarayıcınızın ayarlarından bu sitenin verilerini (çerezler ve site verileri) temizleyebilirsiniz. Örneğin Chrome'da adres çubuğundaki site simgesine tıklayıp "Site ayarları" bölümünden verileri silebilirsiniz. Gizli sekmede gezinirseniz tercih, pencere kapanınca kendiliğinden silinir.

## İletişim

Bu politikayla ilgili sorularınız için <a class="legal__mail" href="mailto:{{ eposta }}" data-copy-email title="Kopyalamak için tıklayın">{{ eposta }}</a> adresine yazabilirsiniz. Kişisel verilerinizin nasıl işlendiğini [KVKK Aydınlatma Metni]({{ '/kvkk-aydinlatma-metni/' | relative_url }}) ve [Gizlilik Politikası]({{ '/gizlilik-politikasi/' | relative_url }}) sayfalarında bulabilirsiniz.
