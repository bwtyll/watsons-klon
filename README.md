# Watsons Ön Yüz Klonu

Web Programlama dersi dönem projesi. Watsons Türkiye sitesinin ön yüzünü örnek alan, yalnız eğitim amaçlı bir çalışmadır. Watsons ile bağlantısı yoktur. Ürünler, metinler ve görseller örnektir; ödeme ve kargo gerçek değildir.

- **Hedef site:** Watsons Türkiye
- **Seçim gerekçesi:** Ödevin gereksinimler listesindeki maddeleri karşıladığı için watsons sitesi seçilmiştir.

## Kurulum

Node.js 22 gerekir (proje 22.24 ile denendi).

Windows için adım adım anlatım, Firebase, GitHub ve teslim listesi [KURULUM-REHBERI.pdf](KURULUM-REHBERI.pdf) dosyasındadır.

```bash
npm install
cp .env.example .env
```

Windows Komut İstemi'nde ikinci komut `copy .env.example .env` olarak yazılır.

İki ayrı terminalde çalıştırın:

```bash
npm run api   # Katalog API'si: http://localhost:3001
npm run dev   # Site: http://localhost:3000
```

`.env` içindeki Firebase alanları boşsa site demo modunda açılır. Bu modda hesap, sepet, sipariş ve yorumlar yalnız tarayıcıda tutulur. Giriş ekranındaki "Örnek Üye ile Hızlı Giriş" düğmesini veya `ayse@ornek.com` / `demo1234` bilgilerini kullanabilirsiniz.

## Firebase'i bağlama

1. [Firebase konsolunda](https://console.firebase.google.com) proje açın ve bir Web uygulaması ekleyin.
2. Security > Authentication > Sign-in method altında **Email/password** seçeneğini açın.
3. Databases & Storage > Firestore altında **production mode** ile veritabanı oluşturun.
4. Firestore'un Rules sekmesine `firestore.rules` içeriğini yapıştırıp yayımlayın.
5. Web uygulamasının ayarlarını `.env` dosyasına yazın ve siteyi yeniden başlatın. `.env` depoya eklenmez.
6. Test kullanıcısı ve örnek sipariş için `.env` içinde `SEED_EMAIL` ve `SEED_PASSWORD` alanlarını doldurup `npm run seed:firebase` çalıştırın.

| Koleksiyon | İçerik | Erişim |
|---|---|---|
| `users` | Profil | Yalnız sahibi; puan ve üyelik seviyesi değiştirilemez |
| `carts` | Sepet | Yalnız sahibi |
| `favorites` | Favori ürünler | Yalnız sahibi |
| `addresses` | Teslimat adresleri | Yalnız sahibi |
| `orders` | Siparişler | Yalnız sahibi okur ve oluşturur; sonradan değiştirilemez |
| `reviews` | Ürün yorumları | Herkes okur; yalnız sahibi ekler ve siler |

## Komutlar

| Komut | İşlev |
|---|---|
| `npm run typecheck` | TypeScript denetimi |
| `npm test` | API, veri servisi, store ve yardımcı işlev testleri |
| `npm run test:firebase` | Firebase servisi ve güvenlik kuralları testleri; Java gerekir (21 ile denendi) |
| `npm run build` | Sunucu derlemesi |
| `npm run generate` | Statik HTML üretimi; önce `npm run api` çalışmalıdır |

`build` çıktısı `node .output/server/index.mjs` ile açılır. Bu komut `.env` dosyasını okumaz; ayarlar ortam değişkeni olarak verilmelidir.

## Klasör yapısı

```
components/   atoms (17), molecules (32), organisms (26)
layouts/      default, auth, checkout, account
pages/        25 sayfa
stores/       auth, cart, favorites, catalog, ui, orders, addresses
composables/  useAuth, useCart, useProducts, useDebounce, useToast ve diğerleri (10)
middleware/   auth, guest, cart-not-empty
services/     Firebase ve demo veri servisleri
plugins/      Firebase bağlantısı ve oturumun başlatılması
types/        Ortak TypeScript tipleri
utils/        Biçimlendirme, doğrulama ve yönlendirme işlevleri
server-api/   Express katalog API'si ve örnek veriler
scripts/      Firebase örnek veri betiği
tests/        Vitest testleri
```

## Sayfalar ve render modları

| Sayfa | Yol | Mod |
|---|---|---|
| Ana sayfa | `/` | SSR |
| Kategori | `/category/[slug]` | SSR |
| Ürün detay | `/product/[id]` | SSR |
| Arama | `/search` | SSR |
| Marka | `/brand/[slug]` | SSR |
| Bütün markalar | `/brands` | SSR |
| Kampanyalar | `/campaigns` | SSR |
| Giriş, kayıt, şifre sıfırlama | `/login`, `/register`, `/forgot-password` | SSR (varsayılan) |
| Hakkımızda | `/about` | SSG |
| Sık sorulan sorular | `/faq` | SSG |
| İletişim | `/contact` | SSG |
| Gizlilik politikası | `/privacy` | SSG |
| İade ve değişim | `/returns` | SSG |
| Kullanım koşulları | `/terms` | SSG |
| Sepet | `/cart` | CSR |
| Ödeme | `/checkout` | CSR |
| Sipariş onayı | `/order-confirmation` | CSR |
| Favoriler | `/favorites` | CSR |
| Hesap özeti | `/account` | CSR |
| Siparişler ve sipariş detayı | `/account/orders`, `/account/orders/[id]` | CSR |
| Adresler | `/account/addresses` | CSR |
| Yorumlarım | `/account/reviews` | CSR |

404 ve genel hata ekranı `error.vue` dosyasındadır.

**Neden bu dağılım?** Katalog sayfaları arama motorlarında görünmeli ve ilk açılışta dolu gelmelidir, bu yüzden SSR'dır. Bilgilendirme sayfaları nadiren değiştiği için derlemede HTML'e çevrilir. Sepet, ödeme ve hesap sayfaları kullanıcıya özeldir; oturum yalnız tarayıcıda bilindiği için CSR'dır.

## API

`server-api/app.mjs` 14 GET ucu sunar. Yanıtlar `{ ok, data }`, hatalar `{ ok: false, error }` biçimindedir.

- `/api/products`: `q`, `category`, `brand`, `type`, `sort`, `page`, `pageSize` ve diğer filtreler. `category`, `brand` ve `type` virgülle birden çok değer alır; yanıttaki `facets` filtre seçeneklerinin ürün sayılarını verir
- `/api/products/:id`, `/api/products/:id/related`
- `/api/categories`, `/api/categories/:slug`, `/api/brands`, `/api/brands/:slug`
- `/api/campaigns`, `/api/banners`, `/api/featured`, `/api/deals`
- `/api/search/suggestions`, `/api/stock/:productId/:variantId`, `/api/coupons/:code`

## Görseller

| Görsel | Kaynak | Lisans |
|---|---|---|
| `public/images/products/` (ürün ve reklam kutusu çizimleri) | Claude Code ile bu proje için Blender'da üretildi | Projeye ait |
| `public/images/yardim-botu.png`, bildirim zili ve simgeler | Bu proje için üretildi; yardım karakteri Blender'da | Projeye ait |
| `public/images/photos/` (kategori, ürün ve afiş fotoğrafları) | Unsplash; tek tek kaynakları aşağıda | [Unsplash License](https://unsplash.com/license) |
| `public/images/watsons-logo.webp` ve ondan kesilen sekme ikonu `public/sekme-ikonu.png` | Projeye elle verilen dosya; ajan tarafından siteden indirilmedi | Logo ve marka Watsons'a aittir. Yalnız eğitim amacıyla kullanılır |
| `public/fonts/rubik-*` | [Rubik, Fontsource](https://fontsource.org/fonts/rubik) | SIL Open Font License 1.1 |
| `public/fonts/unbounded-*` | [Unbounded, Fontsource](https://fontsource.org/fonts/unbounded) | SIL Open Font License 1.1 |

### Fotoğraflar

Hepsi ücretsiz kullanıma açık Unsplash fotoğraflarıdır; kırpıldı ve küçültüldü. Üzerinde okunan marka logosu olan fotoğraf seçilmedi. Unsplash lisansı kaynak yazmayı zorunlu tutmaz, burada yine de yazıldı.

| Dosya | Kullanıldığı yer | Fotoğrafçı | Kaynak |
|---|---|---|---|
| `makyaj-1.webp` | Makyaj | Evangeline Sarney | [unsplash.com/photos/NnsqpLjiA94](https://unsplash.com/photos/NnsqpLjiA94) |
| `makyaj-2.webp` | Makyaj | Jen Vazquez | [unsplash.com/photos/-NLfVaPLwmQ](https://unsplash.com/photos/-NLfVaPLwmQ) |
| `cilt-bakim-1.webp` | Cilt Bakım | Kadarius Seegars | [unsplash.com/photos/amber-glass-bottle-on-wooden-pedestal-Mxy5gokl8mE](https://unsplash.com/photos/amber-glass-bottle-on-wooden-pedestal-Mxy5gokl8mE) |
| `cilt-bakim-2.webp` | Cilt Bakım | Kelsey Curtis | [unsplash.com/photos/white-cream-smear-on-beige-surface-kD9qprR6HBI](https://unsplash.com/photos/white-cream-smear-on-beige-surface-kD9qprR6HBI) |
| `sac-bakim-1.webp` | Saç Bakım | andrew davies | [unsplash.com/photos/two-pump-bottles-on-a-dark-shelf-Ye7Y2jwp8s8](https://unsplash.com/photos/two-pump-bottles-on-a-dark-shelf-Ye7Y2jwp8s8) |
| `sac-bakim-2.webp` | Saç Bakım | Paul Siewert | [unsplash.com/photos/black-and-brown-hair-dnpa8k6TGRE](https://unsplash.com/photos/black-and-brown-hair-dnpa8k6TGRE) |
| `k-beauty-1.webp` | K-Beauty | Laura Jaeger | [unsplash.com/photos/a-woman-with-a-white-mask-covering-her-face-gAIHtDi26hM](https://unsplash.com/photos/a-woman-with-a-white-mask-covering-her-face-gAIHtDi26hM) |
| `k-beauty-2.webp` | K-Beauty | Laura Jaeger | [unsplash.com/photos/a-woman-putting-a-sheet-of-paper-on-her-face-DMfTN5yY3I8](https://unsplash.com/photos/a-woman-putting-a-sheet-of-paper-on-her-face-DMfTN5yY3I8) |
| `kisisel-bakim-1.webp` | Kişisel Bakım | freestocks | [unsplash.com/photos/green-and-brown-sliced-cheese-DlZD4V2j9oM](https://unsplash.com/photos/green-and-brown-sliced-cheese-DlZD4V2j9oM) |
| `kisisel-bakim-2.webp` | Kişisel Bakım | Nataliya Melnychuk | [unsplash.com/photos/hands-applying-lotion-from-white-pump-dFBhXJHKNeo](https://unsplash.com/photos/hands-applying-lotion-from-white-pump-dFBhXJHKNeo) |
| `erkek-bakim-1.webp` | Erkek Bakım | Supply | [unsplash.com/photos/man-shaving-his-beard-B8Ee_6rjxeA](https://unsplash.com/photos/man-shaving-his-beard-B8Ee_6rjxeA) |
| `erkek-bakim-2.webp` | Erkek Bakım | Helen Barth | [unsplash.com/photos/person-holding-gray-metal-tool-i2WExMB2kII](https://unsplash.com/photos/person-holding-gray-metal-tool-i2WExMB2kII) |
| `parfum-1.webp` | Parfüm | Birgith Roosipuu | [unsplash.com/photos/perfume-bottle-and-cosmetic-jars-nka_sIQpKEU](https://unsplash.com/photos/perfume-bottle-and-cosmetic-jars-nka_sIQpKEU) |
| `parfum-2.webp` | Parfüm | Kier in Sight Archives | [unsplash.com/photos/a-clear-glass-perfume-bottle-with-black-cap-j1vg92xdoX4](https://unsplash.com/photos/a-clear-glass-perfume-bottle-with-black-cap-j1vg92xdoX4) |
| `aksesuar-1.webp` | Aksesuar | Denisa Rama | [unsplash.com/photos/a-makeup-brush-with-scattered-coral-powder-BuPHrr4rbR0](https://unsplash.com/photos/a-makeup-brush-with-scattered-coral-powder-BuPHrr4rbR0) |
| `aksesuar-2.webp` | Aksesuar | Edz Norton | [unsplash.com/photos/black-and-brown-makeup-brush-set-PEttXYw9hi8](https://unsplash.com/photos/black-and-brown-makeup-brush-set-PEttXYw9hi8) |
| `ev-yasam-1.webp` | Ev ve Yaşam | No Revisions | [unsplash.com/photos/hand-lighting-candle-in-glass-jar-OAW0OCLn52I](https://unsplash.com/photos/hand-lighting-candle-in-glass-jar-OAW0OCLn52I) |
| `ev-yasam-2.webp` | Ev ve Yaşam | Sixteen Miles Out | [unsplash.com/photos/a-lit-candle-sitting-on-top-of-a-wooden-table-oDfeFV-Y2v0](https://unsplash.com/photos/a-lit-candle-sitting-on-top-of-a-wooden-table-oDfeFV-Y2v0) |
| `saglikli-yasam-1.webp` | Sağlıklı Yaşam | Leohoho | [unsplash.com/photos/brown-and-yellow-medication-tablets-DRchVK5apjw](https://unsplash.com/photos/brown-and-yellow-medication-tablets-DRchVK5apjw) |
| `saglikli-yasam-2.webp` | Sağlıklı Yaşam | Madara | [unsplash.com/photos/citrus-slices-with-supplement-beads-6IfOjsRKtCg](https://unsplash.com/photos/citrus-slices-with-supplement-beads-6IfOjsRKtCg) |
| `afis-1.webp` | Ana sayfa afişi: Yılbaşı Hediyeleri | Mel Poole | [unsplash.com/photos/gift-boxes-with-red-baubles-on-top-LUPXhXj2ip0](https://unsplash.com/photos/gift-boxes-with-red-baubles-on-top-LUPXhXj2ip0) |
| `afis-2.webp` | Ana sayfa afişi: Kore Güzelliği | Towfiqu barbhuiya | [unsplash.com/photos/green-ceramic-round-bowl-on-white-table-0BEqLfQwVzM](https://unsplash.com/photos/green-ceramic-round-bowl-on-white-table-0BEqLfQwVzM) |
| `afis-3.webp` | Ana sayfa afişi: Makyaj Sahnesi | Shamblen Studios | [unsplash.com/photos/pink-and-brown-makeup-brush-set-xwM61TPMlYk](https://unsplash.com/photos/pink-and-brown-makeup-brush-set-xwM61TPMlYk) |

Her kategorinin iki fotoğrafı, kategori görselinde, o kategoriye en uygun iki ürünün kartında ve kategorideki bütün ürünlerin sayfasındaki galeride kullanılır.

Watsons'ın reklam ve ürün fotoğrafları kullanılmadı. Renkler, ölçüler ve yerleşim gerçek siteye bakılarak yazıldı. "Watsons" adı ve sitede geçen gerçek marka adları sahiplerine aittir.

Bir ürünün, kategorinin veya bannerın görselini değiştirmek için dosyayı `public/images/site/` klasörüne koyun; adlar [GORSEL-LISTESI.md](GORSEL-LISTESI.md) içindedir. Eklenen görselin kaynağı ve hak sahibi bu tabloya yazılmalıdır.

## Bilinen eksikler

- Firebase bağlantısı yerel emülatörde denendi, gerçek bir Firebase projesinde henüz denenmedi.
- Demo modunda şifre sıfırlama e-postası gönderilmez.
- İletişim formu mesajı bir yere göndermez ve bunu ekranda belirtir.
- Ürünlerin 20'sinde kapak görseli Unsplash fotoğrafıdır, kalan 80'inde üç boyutlu çizimdir. Fotoğraflar temsilidir, satılan ürünün kendisini göstermez.
- Genel hata (500) ekranı tarayıcıda denenmedi.
- Stok sınırı sepette tarayıcıda uygulanır; sipariş verilince katalogdaki stok azalmaz.
- Sipariş tutarı istemcide hesaplanır. Gerçek bir mağazada bunu sunucu doğrulamalıdır.
