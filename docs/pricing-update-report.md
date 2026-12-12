# Laporan pembaruan layanan dan pricing GALACODE

Sumber: [SERVICE & PRICING, gid 2026760600](https://docs.google.com/spreadsheets/d/1U8el4WYgTiS99PRj9gYmnSnzJZ9ZNjfxELxAOUdvKIE/edit?gid=2026760600). Sheet dibaca tanpa perubahan. Data terisi berada pada baris 1–21; pembacaan hingga baris 1000 memastikan tidak ada bagian layanan tambahan di bawahnya. Tab Australia tidak dibaca atau digunakan.

## Ringkasan implementasi

Project menggunakan Astro 7, Tailwind 3, TypeScript, Motion, dan kamus Indonesia/Inggris. Audit mencakup 14 route, komponen layanan, pricing card/modal, perbandingan paket, FAQ, halaman tentang, form konsultasi, pesan WhatsApp, metadata SEO, dan aset publik. Tidak ditemukan kalkulator harga atau JSON-LD pricing pada project ini.

Data publik dipusatkan dalam `src/data/pricing.ts`: tujuh paket, fitur, jumlah revisi, estimasi, perbandingan, tujuh fasilitas bersama, sebelas add-on, format Rupiah, serta ketentuan layanan. Kedua bahasa memakai nominal IDR yang sama. Tidak ditambahkan dependency atau integrasi Google Sheets API; workbook dan data internal tidak dimasukkan ke repository, API publik, atau bundle frontend.

Desain card, modal, tab, branding, tipografi, dan animasi dipertahankan. Card menampilkan ringkasan lima fitur; detail lengkap tersedia melalui modal. Penawaran add-on ditambahkan memakai gaya visual yang sudah ada.

## Perbandingan harga

Harga baru merupakan harga mulai, sekali bayar. Biaya tahunan terpisah; nominalnya dikonsultasikan sesuai konfirmasi pemilik.

| Paket | Harga lama | Harga baru |
| --- | --- | --- |
| Spark Lite | Rp249.000 | Mulai Rp249.000 |
| Spark | Rp699.000 | Mulai Rp499.000 |
| Starter | Rp1.499.000 | Mulai Rp899.000 |
| Growth | Rp2.699.000 | Mulai Rp1.499.000 |
| Scale | Rp5.999.000 | Mulai Rp5.599.000 |
| Enterprise | Konsultasi | Konsultasi Harga |
| Custom Solution | Konsultasi | Konsultasi Harga |

## Perubahan cakupan

- Ketujuh paket utama tetap tersedia; tidak ada paket utama baru atau dihapus.
- Starter: batas section disesuaikan menjadi hingga 10–12 section.
- Growth: rincian beranda, tentang kami, layanan, portofolio/galeri, kontak, form kontak, Maps, bantuan copywriting, dan FAQ opsional kini mengikuti sheet.
- Scale: import 50 produk awal ditampilkan sesuai sumber, dengan pengelolaan produk, pencarian, gambar, WhatsApp order, dan dashboard ringkasan.
- Enterprise: hanya fitur resmi yang dipertahankan. Klaim reporting, role/permission, dan workflow custom yang tidak tercantum di paket sumber dihapus.
- Custom Solution: delapan contoh proyek dan enam hasil pekerjaan mengikuti sumber. Klaim tambahan integrasi API/workflow dan infrastruktur yang tidak dinyatakan di sheet dihapus.
- Fasilitas bersama: domain satu tahun (.my.id untuk Spark Lite, .com untuk Spark ke atas), SSL/HTTPS, mobile responsive, optimasi performa dasar, SEO on-page dasar, integrasi WhatsApp, dan konsultasi gratis.
- Klaim semua desain dibuat dari nol diperbaiki: Spark Lite template, Spark standard, paket Starter hingga Enterprise premium, Custom Solution custom.
- Paket lama Minor Refresh, Landing Page Refresh, Website Visual Refresh, Website Rebuild, dan System Rebuild ditarik dari publikasi. Sesuai arahan pemilik, Redesign & Rebuild tetap ditawarkan sebagai konsultasi tanpa harga, fitur paket, atau estimasi lama.
- Form konsultasi memakai daftar paket dan harga dari katalog, termasuk dalam teks WhatsApp. Rentang budget merupakan input pelanggan, bukan harga paket, dan tetap tersedia dengan format Rupiah konsisten.
- Metadata pricing diperbarui memakai harga minimum dari katalog. Halaman homepage, layanan, dan portfolio tidak memiliki nominal paket lama tersendiri sehingga tidak memerlukan perubahan markup.

## Add-on yang ditambahkan ke website

| Add-on | Harga |
| --- | --- |
| Section tambahan | Rp100.000 / section |
| Halaman tambahan | Rp350.000 / halaman |
| Multi Bahasa | Rp500.000 |
| Blog / Artikel | Rp400.000 |
| CMS WordPress | Rp1.000.000 |
| Form ke Email | Gratis |
| Form ke Google Sheets | Rp250.000 |
| Integrasi Payment Gateway | Mulai Rp750.000 |
| Domain Premium (.id, dll) | Selisih harga domain |
| Revisi tambahan | Rp100.000 / revisi |
| Prioritas Pengerjaan | Mulai Rp500.000 |

## Keputusan yang dikonfirmasi pemilik

- Estimasi website dipertahankan: Spark Lite 2–3 hari kerja; Spark 3–5; Starter 5–7; Growth 7–10; Scale 10–14; Enterprise 14–30 hari kerja atau menyesuaikan kompleksitas; Custom Solution menyesuaikan kompleksitas. Card, modal, perbandingan, dan FAQ kini memakai nilai yang sama.
- Rincian dan ringkasan estimasi pada sheet berbeda, termasuk teks “2-3 Senin”. Tidak dilakukan koreksi pada spreadsheet.
- Redesign & Rebuild menjadi konsultasi tanpa rincian paket lama.
- Harga paket sekali bayar, kemudian ada biaya tahunan terpisah.
- Ketentuan yang belum ditentukan ditulis sebagai konsultasi, termasuk DP/pelunasan, metode pembayaran, invoice, cakupan/durasi hosting, perpanjangan, maintenance, garansi, dan support. Klaim gratis atau metode pembayaran lama yang belum terverifikasi dihapus.

## File yang diubah atau ditambahkan

| File | Perubahan |
| --- | --- |
| `src/data/pricing.ts` | Katalog publik terpusat dan pembentukan teks ID/EN |
| `src/i18n/id.ts` | Menggunakan katalog; FAQ dan formulir diselaraskan |
| `src/i18n/en.ts` | Terjemahan memakai katalog Indonesia dan IDR |
| `src/components/pricing/PricingPackages.astro` | Fitur dari katalog; Redesign konsultasi |
| `src/components/pricing/PricingCard.astro` | Label sekali bayar dan biaya tahunan terpisah |
| `src/components/pricing/PricingModal.astro` | Label periode pembayaran pada detail paket |
| `src/components/pricing/PricingComparison.astro` | Perbandingan diturunkan dari katalog |
| `src/components/pricing/PricingIncluded.astro` | Tujuh fasilitas bersama dari katalog |
| `src/components/pricing/PricingAddons.astro` | Daftar sebelas add-on |
| `src/components/pages/PricingPage.astro` | Memasang bagian add-on |
| `src/components/pages/ContactPage.astro` | Pilihan paket terbaru dan format budget |
| `scripts/check-pricing.mjs` | Pemeriksaan katalog dan regresi browser |
| `package.json` | Perintah `typecheck:pricing` dan `test:pricing` |
| `.gitignore` | Mengabaikan bukti pengujian lokal `.local/` |
| `docs/pricing-update-report.md` | Laporan implementasi dan validasi |

## Validasi

- `npm run build`: berhasil, menghasilkan 14 halaman statis.
- `npm run typecheck:pricing`: berhasil, pemeriksaan TypeScript strict pada katalog serta seluruh modul i18n. Project tidak menyediakan konfigurasi pemeriksaan tipe Astro menyeluruh.
- `npm run test:pricing`: pemeriksaan katalog dan browser Chromium untuk versi Indonesia/Inggris, pergantian bahasa, lebar 390/768/1440 piksel, teks katalog, modal, URL WhatsApp, form konsultasi, overflow horizontal, seluruh 14 route, harga usang, dan error JavaScript. Jalankan setelah build; memerlukan Node yang mendukung type stripping TypeScript dan Chromium Playwright.
- `git diff --check`: berhasil; hanya ada pemberitahuan normalisasi LF/CRLF pada Windows.
- Project tidak memiliki script/config lint atau test suite lama. Tidak ditambahkan linter/dependency baru. Kompilasi Astro, TypeScript strict, pemeriksaan diff, dan regresi browser dipakai sebagai validasi yang tersedia.
- Pesan WhatsApp diverifikasi melalui URL dan intersepsi `window.open`; tidak ada pesan yang benar-benar dikirim kepada pihak lain.
- Bukti screenshot: `.local/pricing-evidence/id-390.png`, `id-768.png`, `id-1440.png`, serta versi `en` pada ukuran yang sama.

## Hal yang belum ditetapkan dan potensi masalah

- Nominal biaya tahunan, hosting, perpanjangan, maintenance, serta ketentuan pembayaran/garansi masih memerlukan keputusan bisnis jika ingin dipublikasikan lebih rinci. Saat ini ditampilkan sebagai konsultasi sesuai arahan pemilik, sehingga tidak menghalangi implementasi ini.
- `astro.config.mjs` masih memakai `site: https://galacode.id`, sedangkan URL yang diberikan adalah `https://galacode.my.id`. Ini berpotensi memengaruhi canonical/hreflang; tidak diubah karena pemilihan domain utama berada di luar pembaruan pricing.
- Build memberi peringatan bahwa basis data Browserslist berusia enam bulan. Build tetap berhasil; dependency tidak diperbarui dalam pekerjaan ini.
- Pembukaan website production melalui alat web tidak berhasil. Validasi fungsional dilakukan pada hasil production build lokal, bukan website yang sudah dideploy.
- Pengujian browser dilakukan pada Chromium; tidak mencakup Safari/Firefox atau pengiriman pesan WhatsApp nyata.
- Tidak ada deployment ke production, perubahan spreadsheet, commit, atau push.
