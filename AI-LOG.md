# AI-LOG.md

Projede yapay zekayla yapılan işlerin kaydı. Yalnız gerçekten yapılan çalışmalar yazılır.

**Araçlar:** 5-18 arası kayıtlarda Claude Code kullanıldı. 1-4 arası kayıtlar projede önceden vardı; hangi araçla yapıldıkları ve istemleri yazılmamış.

**Elle yapılan düzeltmeler:** 5-18 arası kayıtlardaki kodu, denemeleri ve düzeltmeleri Claude Code yaptı. Ödevin sahibi kodu inceledikçe kendi düzeltmelerini en alttaki bölüme eklemelidir.

## Önceki kayıtlar

1. **Store ve tip hizalama:** `stores/cart.ts` kupon, kargo eşiği, adet kontrolü ve `clearCart` ile güncellendi. `MiniCartDrawer.vue` ve `pages/product/[id].vue` buna uyarlandı.
2. **Ayar temizliği:** `nuxt.config.ts` içindeki yinelenen `export default` (`TS2528`) giderildi, `routeRules` ayrımı korundu.
3. **Giriş ve hesap:** `stores/auth.ts`, `middleware/auth.ts`, giriş ve hesap sayfaları çerez ve `localStorage` ile kuruldu. Bu yapının yerini 10. kayıttaki servis aldı.
4. **Doğrulama:** `npx nuxi prepare && npx nuxi typecheck` hatasız tamamlandı.

## 24 Aralık 2026

Kişinin istemi: "watsınsun aynusını yapacağız gereksinim dosyaısna göre burada başalnmış bri şeyt var gereksinim dosyaısna göre devam edeceğiz eksiklerini yapacağız". Claude Code bunu önce bir incelemeye, sonra dört işe böldü ve her işin ayrıntılı istemini kendisi yazdı. Aşağıdaki "İstem" satırları bu istemlerin özetidir.

5. **Eksik analizi**
   - **İstem:** Gereksinim belgesini kodla karşılaştır, hiçbir dosyayı değiştirme.
   - **Çıktı:** 12 sayfa boş iskeletti; 15 atomdan 1'i, 4 Firebase koleksiyonundan hiçbiri vardı.
   - **Değerlendirme:** Yalnız kod okundu, bu yüzden bulunan hatalar düzeltilmeden önce ayrıca doğrulandı.
6. **Ödeme akışı**
   - **İstem:** `/checkout` formu neden görünmüyor, bul ve düzelt.
   - **Çıktı:** `layouts/checkout.vue` içinde `<slot />` yoktu. Ödeme; adres, kargo ve ödeme adımlarına bölündü, form doğrulaması eklendi.
   - **Düzeltme:** Adımlar mobil ekranda taşıyordu, giderildi. Kart bilgisi hiçbir yere kaydedilmiyor.
7. **Tek API sunucusu**
   - **İstem:** `server.cjs` ile `server-api` arasında tek sunucuda karar kıl.
   - **Çıktı:** API `server-api/app.mjs` dosyasında toplandı.
   - **Düzeltme:** Ürün detayı `{ ok, data }` zarfını açmadığı için başlık ve fiyat boş geliyordu. API'deki `KBEAUTY15` kuponu sepetteki `BAKIM15` ile eşitlendi. Türkçe harfli arama düzeltildi.
8. **Ortak bileşenler, store'lar ve tipler**
   - **İstem:** Atomic Design katmanlarını asgari sayılara tamamla, bileşenleri sayfalarda gerçekten kullan.
   - **Çıktı:** 16 atom, 23 molecule, 20 organism, 7 store, 10 composable, 3 middleware.
   - **Düzeltme:** `stores/catalog.ts` içindeki yasak `any` kullanımları kaldırıldı.
9. **Eksik sayfalar**
   - **İstem:** Boş iskelet sayfaları gerçek içerikle yap, olmayanları ekle.
   - **Çıktı:** Arama, kampanyalar, favoriler, kayıt, şifre sıfırlama, sipariş onayı, sipariş detayı, yorumlarım, altı bilgilendirme sayfası ve hata ekranı.
   - **Düzeltme:** Sepette hesaplanmayan "%50 indirim" kampanya metni kaldırıldı. Mobil filtre paneli ilk seçimde kapanıyordu, giderildi.
10. **Firebase veri katmanı**
    - **İstem:** Giriş, sipariş ve adresleri sahte veriden Firebase'e taşı; gizli anahtar isteme.
    - **Çıktı:** Aynı arayüzü kullanan Firebase ve demo servisleri, 6 koleksiyon, örnek veri betiği.
    - **Değerlendirme:** Kayıt sırasında oturum, profil belgesi yazılmadan açıldığı için dinleyici kaydın bitmesini bekleyecek biçimde yazıldı.
11. **Firestore güvenlik kuralları**
    - **İstem:** Kullanıcı yalnız kendi verisine erişsin.
    - **Çıktı:** `firestore.rules`. Kullanıcı puanını artıramaz, verilmiş siparişi değiştiremez.
    - **Doğrulama:** Yerel emülatörde 6 test geçti. Başka kullanıcının verisini okuma ve yazma denemeleri reddedildi.
12. **Hidrasyon ve fiyat hataları**
    - **İstem:** Sayfaları tarayıcıda dene, konsolu temiz tut.
    - **Çıktı:** Header'daki hidrasyon uyuşmazlığı giderildi; sepet ve favoriler sayfa oturduktan sonra dolduruluyor.
    - **Düzeltme:** Ürün kartı pahalı seçenekte eski fiyatı gösterip sepete farklı fiyat ekliyordu.
13. **Birim testleri**
    - **İstem:** API, veri servisi, store ve yardımcı işlevler için Vitest testleri yaz.
    - **Çıktı:** 29 test.
    - **Düzeltme:** Test ortamında `import.meta.client` boş kaldığı için sepet testi geçmiyordu; hata uygulamada değil test ayarındaydı ve orada düzeltildi.
14. **Temiz kurulum ve uçtan uca deneme**
    - **İstem:** README adımlarıyla sıfırdan kur, ana akışı dene.
    - **Çıktı:** `npm install`, tip denetimi, testler, `build` ve `generate` hatasız tamamlandı. Kayıt, adres, sipariş ve yeniden giriş akışı Chrome'da Firebase emülatörüyle çalıştı, konsolda hata çıkmadı.
    - **Eksik:** Gerçek bir Firebase projesiyle henüz denenmedi.
15. **Görünümü gerçek siteye yaklaştırma**
    - **İstem:** "görsle yok hiçbir şey yok demo ayzıyor her yerde", ardından gerçek sayfayı inceleyip aynısını yap.
    - **Çıktı:** Gerçek site tarayıcıda açılıp renk, yazı tipi, ölçü ve yerleşimine bakıldı. Header, açılır menü, reklam kutuları, marka daireleri, slider, ürün kartı, footer ve geçiş efektleri yeniden yazıldı. 100 ürüne ad, tür ve ayrı görsel verildi, `/brands` sayfası eklendi.
    - **Değerlendirme:** Gerçek logo, reklam ve ürün fotoğrafları kopyalanmadı; ürün görselleri Blender'da üretildi. Sonradan konacak görseller için `public/images/site/` klasörü bağlandı.
16. **Fotoğraflar ve logo**
    - **İstem:** "Watsons sitesinden hiçbir şey kopyalama. Onun yerine Unsplash veya Pexels'ten ücretsiz kullanıma açık fotoğraflar bul ve projeye kendin ekle". Logo dosyası ayrıca elle verildi.
    - **Çıktı:** Her kategori için 2, ana sayfa için 3 Unsplash fotoğrafı `public/images/photos/` klasörüne eklendi ve kategori, ürün kartı, ürün sayfası ve slider'a bağlandı. Verilen logo header'a, giriş ve ödeme sayfalarına kondu.
    - **Değerlendirme:** Üzerinde Clinique, Dior ve Chanel gibi marka adları okunan aday fotoğraflar elendi. Kaynaklar README'ye yazıldı.
17. **Gerçek siteyle yan yana düzeltme**
    - **İstem:** Header'daki mavi şerit kaydırınca kaybolsun; zil, sepet, filtre, ürün sayfası, reklam kutuları, footer ve boyutlar gerçek siteyle aynı düzende olsun.
    - **Çıktı:** Gerçek site tarayıcıda açılıp renk, yazı tipi ve boyutlar ölçüldü. Marka rengi, header, `OfferBanner`, `FilterGroup`, ürün sayfası ve footer buna göre yeniden yazıldı. Filtrelerde birden çok marka seçilebiliyor, seçeneklerin yanında ürün sayısı yazıyor.
    - **Düzeltme:** Reklam kutularındaki yazı ve ürünler taşıyordu; ölçüler kutunun genişliğine bağlandı.
    - **Değerlendirme:** Gerçek sitenin karakteri ve reklam görselleri kopyalanmadı; yardım karakteri bu proje için çizildi.

18. **Teslim öncesi denetim**
    - **İstem:** "hocanınn ekik bukacaı yerler var mı kodd ve uı tarafında bir de respınsive mi iyice bak buna"
    - **Çıktı:** Bütün sayfalar 360, 768, 1024, 1190 ve 1440 piksel genişlikte açıldı; sepet, ödeme, adres, giriş ve yorum akışları üç genişlikte denendi.
    - **Düzeltme:** Sepette stoktan fazla adet seçilebiliyordu, sınırlandı. Aynı ürünün iki rengi sepette ayırt edilemiyordu; renk veya boy artık sepette, ödemede ve siparişte yazıyor. Hakkımızda sayfasındaki marka sayısı 8 yerine 13 yapıldı. Örnek ürüne iki örnek yorum eklendi. "İndirimli Ürünler" filtresi dört kategoride boş çıkıyordu, indirimler bütün kategorilere dağıtıldı.

## İnsan denetimiyle bulunanlar

24 Aralık 2026'da projeyi yönlendiren kişi siteyi kendi bilgisayarında açtı, gerçek siteyle karşılaştırdı ve aşağıdakileri bildirdi. Bu kişi ödevin sahibi değildir. Koddaki düzeltmeleri Claude Code yaptı; ayrıntılar 15-17. kayıtlardadır.

| Fark edilen | Yapılan |
| --- | --- |
| Ürün görselleri yoktu, arayüzde her yerde "demo" yazıyordu | 100 ürüne ayrı görsel verildi, "demo" yazıları kaldırıldı; yalnız iletişim ve SSS sayfalarındaki "gerçek ödeme veya mesaj yok" açıklamaları kaldı |
| Yazı tipi, slider, kutular, geçiş efektleri, header ve footer gerçek siteden farklıydı | Hepsi gerçek sitenin ölçülerine göre yeniden yazıldı |
| Site `text-ink` sınıfı bulunamadı hatasıyla açılmıyordu | Kod değişmedi. Site, yeni renk ayarları eklenmeden önce başlatılmıştı; önbellek silinip yeniden başlatılınca açıldı |
| Ürünler yüklenmiyordu, site API'ye bağlanamıyordu | API o bilgisayarda 3007 portuna alındı, ürünler geldi. Projenin varsayılan portu 3001 olarak kaldı |
| Sekme ikonu gerçek sitedekine benzemiyordu | İkon, elle verilen logo dosyasından yeniden yapıldı |
| Header'daki mavi şerit kaydırınca kaybolmuyordu | Şerit sabit header'ın dışına alındı, kaydırınca kayboluyor |
| Bildirim zili ve sepet bölümü farklıydı, logonun boyutu tutmuyordu | Sayılı zil eklendi, sepet ikonu yenilendi, logo gerçek sitede ölçülen genişliğe getirildi |
| Ürün sayfası, reklam kutuları, footer ve footer'ın üstü farklıydı | Bu bölümler gerçek sitenin düzenine göre yenilendi |
| Filtreleme bölümü farklıydı | Açılıp kapanan, çoklu seçimli ve ürün sayısı gösteren filtreler yazıldı |
| Yardım botunun görseli farklıydı | Yeri, boyutu ve hareketi benzetildi. Karakter kopyalanmadı, bu proje için çizildi |
| Ana sayfadaki kırmızı reklam kutularının yanı boş görünüyordu | Kod değişmedi. API'nin eski sürümü çalışıyordu, yeniden başlatılması istendi |

**Verdiği kararlar:** Watsons sitesinden fotoğraf kopyalanmaması, yerine Unsplash veya Pexels fotoğrafları kullanılması. Logo dosyasını da kendisi verdi.

## Ödevin sahibinin düzeltmeleri

_(Kodu inceleyip değiştirdikçe tarih, dosya ve gerekçeyle buraya yazın.)_
