ST.Focount, Sakarya Üniversitesi Savunma Teknolojileri Focount Kulübü'nün görsel kimliğidir. Focount, Fransızca **Fo**rt **Co**mme **un** **T**urc ("Türk kadar güçlü") ifadesinin kısaltmasıdır. Kimlik iki şeyi birlikte taşır: mühendislik işinin ağırlığı ve 18-25 yaş topluluğunun samimiyeti. Postlar, hikâyeler ve sunumlar bu belgedeki kurallarla hazırlanır. Bir yapay zekâdan görsel isterken bu belgenin tamamını ona verin.

## Kısa kural seti

1. Kulübün adı `ST.Focount` yazılır: boşluksuz, S ve T büyük, nokta bitişik. Tamamı büyük harf olan satırlarda (etiket, başlık) `ST.FOCOUNT` olur. Uzun hali: Savunma Teknolojileri Focount Kulübü.
2. Zemin üç taneden biridir: `night` (koyu tema), `navy` (yarışma ve başarı), `paper` (açık tema). Saf siyah, gri ya da başka renk zemin yoktur. Kırmızı zemin yalnız 5. kuraldaki istisna kararıyla kullanılır.
3. Renk paleti siyah, beyaz, mavi ve kırmızıdır. Her rengin her temada tek bir doğru tonu vardır (Renk bölümü). Başka renk eklenmez.
4. Başlık `Saira Condensed`, metin `Saira`, duygu taşıyan kısa ifade `Pattaya` ile yazılır. Başka font kullanılmaz.
5. Kırmızı az kullanılır ve yalnız vurgulanmak istenen bilgide görünür (saat, tarih, puan, sıralama). Bu bilgi birden fazla öğeye yayılabilir. Başlıkta mavi ile aynı satıra girmez. Bu varsayılan sınırdır; kırmızıyı daha geniş kullanmak (ör. kırmızı zemin) kimlik sorumlusunun o tasarıma özel kararıyla olur.
6. Logo değiştirilmez: koyu zeminde beyaz, açık zeminde siyah. 1080 px genişliğindeki postta en az 240 px genişlikte kullanılır.
7. Görsel olarak kulübün gerçek fotoğrafları ya da paletle çizilmiş iki boyutlu, düz çizimler kullanılır. Yapay zekâ ile üretilmiş görsel kullanılmaz.
8. Gradyan, cam efekti (glassmorphism), parıltı, gölge, emoji ve yuvarlak köşeli kart yığını yoktur.

## Renk

| Ad | Token | Değer | Nerede |
| --- | --- | --- | --- |
| Gece | `night` | `#0B0F16` | Koyu temanın zemini, açık temada metin |
| Kâğıt | `paper` | `#F3F5F8` | Açık temanın zemini |
| Beyaz | `white` | `#FFFFFF` | Koyu zeminde metin, açık temada kutu, beyaz logo |
| Lacivert | `navy` | `#001849` | İmza rengi: yarışma ve başarı zemini, açık temada blok |
| Sinyal mavisi | `signal-blue` | `#009AF9` | Koyu ve lacivert zeminde mavi vurgu |
| Derin mavi | `deep-blue` | `#0060C0` | Açık zeminde mavi vurgu |
| Sinyal kırmızısı | `signal-red` | `#F5504A` | Koyu ve lacivert zeminde kırmızı vurgu |
| Derin kırmızı | `deep-red` | `#C8202B` | Açık zeminde kırmızı vurgu, her temada kırmızı etiket dolgusu, istisna kararıyla kırmızı zemin (üstünde beyaz metin) |

Lacivert, sinyal mavisi ve sinyal kırmızısı kulübün mevcut Instagram postlarından ölçülerek alındı. Ekibin alıştığı renkler korundu, yalnızca tonları sabitlendi ve kurala bağlandı.

**Oran.** Bir postun yaklaşık %80'i zemin ve metindir. Mavi en fazla %15, kırmızı en fazla %5 yer kaplar (kırmızı zemin istisnası hariç). Kırmızı postun vurgulanmak istenen bilgisidir (saat, tarih, puan, sıralama); bu bilgi birden fazla öğeye yayılabilir. Mavi bir şeyi işaret eder (kategori, ikinci başlık satırı, çizgi).

**Tek vurgu kuralı.** Bir başlık ya mavi ya kırmızı vurgu alır, ikisini birden almaz. Eski postlardaki "SANAYİDE ROBOTİK" (kırmızı) + "KATEGORİSİ'NDE" (mavi) dizilişi artık kullanılmaz.

**Temaya göre ton.** Koyu ve lacivert zeminde `signal-blue` ve `signal-red`, açık zeminde `deep-blue` ve `deep-red` kullanılır. Sinyal tonları açık zeminde okunmaz (Kâğıt üstünde sinyal mavisi 2,8:1). Tasarım aracında doğrudan `accent-blue` ve `accent-red` seçilirse doğru ton otomatik gelir.

**Okunabilir eşleşmeler** (WCAG, metin için en az 4,5:1):

| Metin | Zemin | Oran |
| --- | --- | --- |
| `white` | `night` / `navy` | 19,2 / 17,1 |
| `text-muted` (#9AA6B8) | `night` | 7,8 |
| `navy-muted` (#A9B8D6) | `navy` | 8,6 |
| `signal-blue` | `night` / `navy` | 6,4 / 5,7 |
| `signal-red` | `night` / `navy` | 5,6 / 5,0 |
| `night` | `paper` | 17,6 |
| `text-muted` (#566173) | `paper` | 5,7 |
| `deep-blue` | `paper` | 5,6 |
| `deep-red` | `paper` | 5,2 |
| `white` | `deep-red` (etiket) | 5,7 |

**Fotoğraf perdesi.** Fotoğrafın üstüne metin yazılacaksa alt yarıya `scrim` (Lacivert, %90) renginden şeffafa doğru tek bir geçiş konur. Kimlikte izin verilen tek gradyan budur. Fotoğrafa mavi filtre uygulanmaz, renkleri değiştirilmez.

## Temalar

Font ölçüleri ve yerleşim kuralları iki temada da aynıdır. Temalar arasında yalnızca renkler değişir.

- **Koyu (`night` zemin), varsayılan tema.** Etkinlik, workshop, seminer, sosyal buluşma ve genel duyurularda kullanılır.
- **Koyu, lacivert zeminli (`navy`).** Yarışma sonucu, başarı, Teknofest ve TÜBİTAK duyurularında kullanılır. Metin `white`, ikincil metin `navy-muted`, çizgi `navy-line`.
- **Açık (`paper` zemin).** Bilgilendirme, sınav dönemi, iş birliği ve sponsor postlarında, ayrıca yazdırılacak belgelerde kullanılır. Logo siyah. Lacivert burada blok alanı olarak kullanılabilir: içinde beyaz metin olan tam genişlikte bir şerit.
- **Milli ve dini günler.** Tek bir fotoğraf, `display` başlık ve `accent` ile tek satır yazılır, logo alt ortada durur. Bayrak fotoğraftaki haliyle kalır, rengi değiştirilmez.

## Yazı

| Rol | Font | Ağırlık | Canva |
| --- | --- | --- | --- |
| Başlık, sayı | Saira Condensed | 700, 800 | Var |
| Metin, etiket | Saira | 400, 500, 600 | Var |
| Dinamik vurgu | Pattaya | 400 (tek kalınlık) | Var |

Fontların hepsi ücretsizdir (SIL Open Font License) ve Türkçe karakterleri eksiksiz taşır. Font dosyaları bu klasörün `fonts/` alt klasöründedir (lisans metinleriyle). Canva'da bulunmayan bir font Canva Pro ile yüklenebilir. Saira'nın köşeli ve yuvarlatılmış harfleri logodaki "focount" yazısıyla aynı aileden gelir. Bu yüzden başlık fontu olarak Saira seçildi.

**Ölçek (1080 px tuval; 1920×1080 slaytta da aynı):**

| Stil | Font | Boyut / satır | Kullanım |
| --- | --- | --- | --- |
| `numeral` | Saira Condensed 800 | 240 / 0,85 | Postun kahramanı olan tek sayı |
| `display` | Saira Condensed 800 | 120 / 0,92 | Kahraman başlık, 1-4 kelime |
| `headline` | Saira Condensed 800 | 72 / 0,95 | Post ve slayt başlığı |
| `title` | Saira Condensed 700 | 44 / 1,0 | Alt başlık, takım adı |
| `lead` | Saira 500 | 32 / 1,25 | Tek cümlelik açıklama |
| `body` | Saira 400 | 26 / 1,4 | Gövde metni |
| `label` | Saira 600, aralık 0,14em | 20 / 1,2 | Etiket ve üst satır, büyük harf |
| `caption` | Saira 500 | 18 / 1,3 | Alt şerit, not |
| `accent-hero` | Pattaya 400 | 140 / 1,0 | Kahraman: Pattaya ana mesaj |
| `accent` | Pattaya 400 | 64 / 1,05 | Eşlik: başlığın yanında, en sık kullanım |
| `accent-sign` | Pattaya 400 | 44 / 1,1 | İmza: kapanış cümlesi |

- `display`, `headline` ve `label` büyük harfle yazılır. `title` ve metin stilleri cümle düzeninde kalır.
- Büyük harfe çevirirken dil Türkçe olmalıdır: "işbirliği" → "İŞBİRLİĞİ", "ışık" → "IŞIK". Bazı araçlar İ yerine I yazar, yayından önce kontrol edilir.
- Postta gövde metni `body` boyutunun (26 px) altına inmez ve en fazla 3 satırdır.
- Bir postta en fazla iki başlık seviyesi kullanılır, örneğin `label` + `display` ya da `numeral` + `headline`.
- **Pattaya (dinamik font)** duyguyu taşır, bilgiyi Saira taşır. Boyu yanındaki Saira başlığa göre seçilir ve başlıktan büyük olmaz:
  - **Kahraman (`accent-hero`, 140 px; slayt kapağında 160 px):** Pattaya postun ana mesajıdır, yanında büyük başlık olmaz (en fazla `title`). Renk `text`. Karşılama, yeni dönem, bayram, sunum kapağı. Örnek: "Hoş geldin!".
  - **Eşlik (`accent`, 64 px):** en sık kullanım. Saira başlığın hemen üstü ya da altı, 16 px aralık. Renk `accent-blue`; milli günlerde `text`. Örnek: "Kutluyoruz!", "Başarılar dileriz".
  - **İmza (`accent-sign`, 44 px):** kapanış cümlesi, alt şeridin 48 px üstü. Renk `accent-blue` ya da `text-muted`. Örnek: "Birlikte daha güçlüyüz!".
- Pattaya postta tek yerde kullanılır, büyük harfe çevrilmez, tarih, saat ya da puan taşımaz, kırmızı olmaz ve 44 px'in altına inmez. Fotoğraf üstüne yalnız `scrim` perdesinin üstünde yazılır.

## Logo

- Dosyalar `logolar/` klasöründedir: `st-focount-logo-white.png` koyu, lacivert ve fotoğraf zemin için, `st-focount-logo-black.png` açık zemin için. İkisi de mevcut logo.jpeg'den çıkarılmış şeffaf PNG'dir (1155 px). Aynı adlı `.svg` dosyaları bu PNG'lerden çizilmiş vektör kopyadır: her boyutta keskin kalır, büyük baskı ve profil görseli için onları kullan. Kulübün asıl vektör (SVG, AI, PDF) dosyası bulunursa hepsinin yerine o kullanılır.
- **Profil görseli:** `profil/` klasöründe, 1080×1080 PNG: `st-focount-profil-gece.png` (`night` zemin) ve `st-focount-profil-lacivert.png` (`navy` zemin), beyaz logo ortada. WhatsApp, Instagram gibi daire kırpan profillerde logo daireye değmez, her yanda logo yüksekliğinin %20'si boşluk kalır.
- Logo yalnız beyaz ya da siyah olur. Maviye, kırmızıya ya da gradyana boyanmaz. Gölge, parıltı ve dış çizgi eklenmez. Oranı bozulmaz, döndürülmez, daire ya da rozet içine alınmaz.
- **En küçük boyut:** 1080 px genişliğindeki postta 240 px, 1920 px slaytta 280 px. Füzenin dış çizgisi logonun 1/190'u kadar incedir. Bu boyutların altında çizgi kaybolur. Mevcut postlarda logo yaklaşık 150 px kullanılıyor, füze bu yüzden görünmüyor.
- **Boşluk:** Logonun her yanında en az logo yüksekliğinin %20'si kadar boş alan bırakılır. Bu, uydu panelinin boyuna denk gelir.
- **Yer:** Postta sol üst köşe, kenarlardan `space-9` (72 px) içeride. Milli ve dini günlerde alt orta. Fotoğraf üstünde sakin bir alana konur, gerekirse `scrim` kullanılır.

## Takımlar

Kutayan İHA, Zenith, Miras, TYZ ve Skyforce-F gibi takımlar kulübün altında çalışan, kendi adı ve logosu olan birliklerdir. Takım logoları ve renkleri değiştirilmez.

- **Takım postu:** Takım logosu üstte öne çıkar. Altta "Takım imzası" yer alır: takım adı, 2 px dikey çizgi ve "ST.Focount takımı" yazısı. Kulüp logosu postta yine sol üsttedir.
- **Birden çok takım aynı karede:** Logolar eşit boyda, aynı `surface` plakaları üzerinde, tek hizada dizilir. Hiçbir takım logosu diğerinden büyük olmaz.
- **Yazım:** takım adı `title` stiliyle, kategori `label` stiliyle yazılır. Örnek: "Zenith" / "ROBOLİG".

## Yerleşim

- **Sabit yerler:** logo sol üstte, etiket sağ üstte, başlık bloğu sol altta, alt şerit en altta. Alt şerit 2 px'lik bir `line` çizgisi, solda `@st_focount` ve sağda kategori ya da "Sakarya Üniversitesi" yazısından oluşur. Her post bu iskeletle açılırsa akış bir bakışta tanınır.
- Her öğe `space-9` (72 px) kenar boşluğuna hizalanır. Metin bloğu sola hizalıdır. Ortalanmış yazı yalnızca milli ve dini gün postlarında kullanılır.
- Köşeler düzdür (`radius-0`). Yalnız etiketler 2 px yuvarlatılır (`radius-1`). Kutu gerekiyorsa `surface` dolgu ve 2 px `line` kenar kullanılır, gölge yoktur. Bir postta en fazla bir kutu olur.
- **Yörünge yayı:** logodaki yörünge çizgisinden gelir. Postta en fazla bir tane, `stroke-orbit` (3 px) kalınlığında, `line` ya da `navy-line` renginde çizilir. Tuvalin dışına taşar ve metnin üstünden geçmez. Üzerinde tek bir `accent-blue` nokta uydu olarak durabilir.
- **Etiket:** `label` stilinde metin, 8 px iç boşluk ve `radius-1` köşeyle yazılır. Mavi etiket çerçevesizdir ve sadece metin rengi alır. Kırmızı etiket `deep-red` dolgu üstünde `white` metindir ve postta tek tanedir.
- **Formatlar:** post 1080×1350 (4:5), kare 1080×1080, hikâye 1080×1920 (üstte 250 px ve altta 340 px'e metin konmaz), slayt 1920×1080 (kenar boşluğu `space-12`, 96 px).

## Görsel ve ikon

- Görsel olarak yalnız kulübün kendi fotoğrafları kullanılır: roketler, İHA'lar, robotlar, yarışma alanı, takım ve etkinlik kareleri. Stok fotoğraf ve yapay zekâ üretimi görsel (parlayan beyin, devre kartı, neon insan yüzü) kullanılmaz. Fotoğraf yoksa renk ve yazıyla ya da çizimle tasarlanır.
- **Çizim:** iki boyutlu ve düz renkli, yalnız paletten. Gradyan, gölge, doku ve 3B yoktur. Konu etkinliğin içeriğinden gelir (kahve, quiz, podyum, roket). Şekiller basit ve kalındır; yüz gerekiyorsa nokta göz ve çizgi ağız yeterlidir.
- Fotoğraf kenardan kenara (tam tuval) ya da `radius-0` köşeli bir çerçeve içinde kullanılır. Eğik kesik, daire maske ve kolaj kullanılmaz.
- İkon gerekirse tek bir set kullanılır: Lucide (lucide.dev), çizgi ikon, 2 px, tek renk (`text` ya da `accent-blue`). Dolu ve çizgi ikon karıştırılmaz. Çizimin parçası olan küçük şekiller (konum pini, onay kutusu) çizimle aynı dolu dili kullanır; o postta Lucide çizgi ikonla karıştırılmaz. Emoji kullanılmaz.
- Hareketli içerikte (Reels, hikâye) yalnızca bir giriş hareketi olur, örneğin başlığın kayarak gelmesi. Yanıp sönme, nabız ve parıltı efekti kullanılmaz.

## Yapay zekâ görünümünden kaçınma

Yapay zekâ ile hazırlanan görsellerde sık görülen kalıplar ve bu kimlikte onların yerine geçen kurallar:

| Kalıp | Bu kimlikte |
| --- | --- |
| Her yerde gradyan | Yalnız fotoğraf perdesi (`scrim`); zeminler düz |
| Gökkuşağı renkler | Yalnız palet; postta en fazla iki vurgu rengi, kırmızı yalnız vurgulanan bilgide |
| Yanıp sönen rozet, parlayan nokta | Rozet yok; etiket düz, hareketsiz |
| Sol kenarı renkli kart | Kutuların kenarı dört yandan eşit 2 px |
| Emoji | Yok; ikon gerekiyorsa Lucide |
| Hizasız öğeler | Her şey 72 px kenara ve sabit yerlere hizalı |
| Rastgele font seçimi | Saira, Saira Condensed, Pattaya; başka font yok |
| Gereksiz tekrar eden metin | Bir post bir mesaj: başlık + en fazla 3 satır |
| Cam efekti | Yarı saydam ve bulanık kutu yok |
| Jenerik slogan, boş abartı | "Geleceği şekillendiriyoruz" yerine somut bilgi: puan, tarih, takım, yer |

## Paylaşmadan önce

1. Zemin `night`, `navy` ya da `paper` mı, logo doğru renkte ve en az 240 px mi?
2. Kırmızı yalnız vurgulanmak istenen bilgide mi (ya da istisna kararı var mı), başlıkta mavi ile aynı satırda değil mi?
3. Yalnız Saira, Saira Condensed ve Pattaya mı var, Pattaya doğru boyda mı (140 / 64 / 44), büyük harflerde İ ve I doğru mu?
4. Logo, etiket, başlık ve alt şerit sabit yerlerinde ve 72 px kenara hizalı mı?
5. Fotoğraf kulübün kendi fotoğrafı, çizim paletten ve iki boyutlu mu? Gradyan, gölge ya da emoji kalmış mı?
