# AGENTS.md

Bu projede çalışan yapay zeka ajanları ve geliştiriciler için kurallar.

## Teknoloji yığını
- Nuxt 3, Vue 3, TypeScript, Pinia, Tailwind CSS
- Katalog verisi: Express (`server-api/app.mjs`, port 3001) ve `server-api/data/`
- Kullanıcı verisi: Firebase Authentication ve Cloud Firestore
- Testler: Vitest, Firebase emülatörü

## Bileşenler (Atomic Design)
- **Atom:** Başka bileşen kullanmaz; store ve API çağrısı içermez. Adı `Base` ile başlar.
- **Molecule:** Atomları birleştirir. Yalnız prop ve emit ile çalışır, store'a erişmez.
- **Organism:** Bağımsız arayüz bölümüdür; store ve composable kullanabilir.
- **Template:** `layouts/`. Sayfa iskeletini ve slot'u verir.
- **Page:** Veriyi `useAsyncData` veya `useFetch` ile çeker, organism'leri birleştirir.
- Alt katman üst katmanı içe aktarmaz: atom, molecule'ü; molecule, organism'i kullanamaz.

## TypeScript ve isimlendirme
- `strict: true` açık kalır. `any` ve `as any` kullanılmaz.
- Ortak tipler `types/` altındadır; aynı tip ikinci kez tanımlanmaz.
- Bütün bileşenler `<script setup lang="ts">` ile yazılır.
- Bileşen dosyaları PascalCase, composable'lar `useX`, store'lar `useXStore` biçimindedir.

## Görünüm
- Renkler ve yazı tipleri `tailwind.config.ts` içindedir (`brand`, `sale`, `ink`, `font-display`); bileşene onaltılık renk yazılmaz.
- Geçiş efektleri `assets/css/tailwind.css` içindedir.
- Arayüzde "demo" yazılmaz.

## Veri kuralları
- Bileşenler ve store'lar Firebase SDK'sını doğrudan çağırmaz. Kullanıcı verisi `useUserData()` üzerinden okunup yazılır (`services/userData.ts`).
- `.env` boşken demo modu, doluyken Firebase çalışır. Yeni bir veri işlemi iki servise de eklenir.
- Firestore'a yeni koleksiyon eklenince `firestore.rules` ve `tests/emulator/` da güncellenir.
- `$userData` yalnız tarayıcıda vardır; SSR sırasında çağrılmaz.
- Girişten sonraki yönlendirme `safeRedirect()` ile site içi yollarla sınırlanır.
- Oturumu `plugins/session.client.ts` başlatır; sepet ve favoriler girişte hesapla birleşir.

## Yapılmaması gerekenler
- API anahtarı, şifre veya `.env` dosyası depoya ya da ajan sohbetine konmaz.
- Kart numarası hiçbir yere kaydedilmez.
- Yapay zeka ajanı Watsons sitesinden logo, fotoğraf veya metin indirmez; siteye otomatik istek atılmaz.
- `public/images/site/` klasörüne görsel eklenince kaynağı README'deki "Görseller" tablosuna yazılır.
- Çalıştırılmamış kod "tamamlandı" sayılmaz. `AI-LOG.md` dosyasına yapılmamış iş yazılmaz.

## Doğrulama
```bash
npm run typecheck
npm test
npm run test:firebase   # Java gerekir
npm run build
npm run generate
```
