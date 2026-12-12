// Public Indonesia catalog, transcribed from SERVICE & PRICING (gid 2026760600).
// Only customer-facing values belong here. Never import the workbook into the app.
// Delivery estimates retain the existing website values, as approved by the user.
type Text = readonly [id: string, en: string];
export type CatalogLocale = 'id' | 'en';
export const localize = (value: Text, lang: CatalogLocale) => value[lang === 'id' ? 0 : 1];
export const formatRupiah = (value: number) => `Rp${new Intl.NumberFormat('id-ID').format(value)}`;
const text = (id: string, en = id): Text => [id, en];

export const packages = [
  { id: 'spark-lite', name: 'Spark Lite', price: 249000, revisions: 1, delivery: text('2–3 Hari Kerja', '2–3 Business Days'),
    suitable: text('UMKM & Personal', 'Small Businesses & Personal'), pages: text('1 Halaman', '1 Page'), sections: text('Hingga 5 Section', 'Up to 5 Sections'), design: text('Template'), summary: text('WA, Maps'),
    features: [text('1 Halaman Website', '1 Website Page'), text('Hingga 5 Section', 'Up to 5 Sections'), text('Profil Singkat Bisnis', 'Brief Business Profile'), text('Tombol WhatsApp', 'WhatsApp Button'), text('Google Maps'), text('Desain Template', 'Template Design'), text('SEO Dasar', 'Basic SEO')] },
  { id: 'spark', name: 'Spark', price: 499000, revisions: 1, delivery: text('3–5 Hari Kerja', '3–5 Business Days'),
    suitable: text('UMKM & Personal', 'Small Businesses & Personal'), pages: text('1 Halaman', '1 Page'), sections: text('Hingga 5 Section', 'Up to 5 Sections'), design: text('Standard'), summary: text('WA, Maps, Form'),
    features: [text('1 Halaman Website', '1 Website Page'), text('Hingga 5 Section', 'Up to 5 Sections'), text('Profil Singkat Bisnis', 'Brief Business Profile'), text('Tombol WhatsApp', 'WhatsApp Button'), text('Google Maps'), text('Form Kontak Sederhana', 'Simple Contact Form')] },
  { id: 'starter', name: 'Starter', price: 899000, revisions: 2, delivery: text('5–7 Hari Kerja', '5–7 Business Days'),
    suitable: text('Landing Page Bisnis', 'Business Landing Page'), pages: text('1 Halaman', '1 Page'), sections: text('Hingga 10–12 Section', 'Up to 10–12 Sections'), design: text('Premium'), summary: text('Testimoni, FAQ, Galeri', 'Testimonials, FAQ, Gallery'),
    features: [text('1 Halaman Landing Page', '1 Landing Page'), text('Hingga 10–12 Section', 'Up to 10–12 Sections'), text('Desain Premium', 'Premium Design'), text('Galeri Foto', 'Photo Gallery'), text('Section Keunggulan', 'Benefits Section'), text('Section Testimoni', 'Testimonials Section'), text('Section FAQ', 'FAQ Section'), text('Form Kontak', 'Contact Form'), text('Google Maps'), text('Copywriting Dibantu', 'Copywriting Assistance'), text('Animasi Interaktif', 'Interactive Animations'), text('Optimasi Performa Website', 'Website Performance Optimization')] },
  { id: 'growth', name: 'Growth', price: 1499000, revisions: 3, delivery: text('7–10 Hari Kerja', '7–10 Business Days'),
    suitable: text('Company Profile'), pages: text('Hingga 5 Halaman', 'Up to 5 Pages'), sections: text('—'), design: text('Premium'), summary: text('Company Profile'),
    features: [text('Hingga 5 Halaman Website', 'Up to 5 Website Pages'), text('Beranda', 'Home'), text('Tentang Kami', 'About Us'), text('Layanan', 'Services'), text('Portofolio / Galeri', 'Portfolio / Gallery'), text('Kontak', 'Contact'), text('Form Kontak', 'Contact Form'), text('Section FAQ (opsional)', 'FAQ Section (optional)'), text('Google Maps'), text('Copywriting Dibantu', 'Copywriting Assistance'), text('Desain Premium', 'Premium Design')] },
  { id: 'scale', name: 'Scale', price: 5599000, revisions: 3, delivery: text('10–14 Hari Kerja', '10–14 Business Days'),
    suitable: text('Website CMS', 'CMS Website'), pages: text('Dashboard + Website'), sections: text('—'), design: text('Premium'), summary: text('CMS Produk', 'Product CMS'),
    features: [text('Dashboard Admin', 'Admin Dashboard'), text('Kelola Produk', 'Product Management'), text('Import 50 Produk Awal', 'Initial Import of 50 Products'), text('Kategori Produk', 'Product Categories'), text('Detail Produk', 'Product Details'), text('Pencarian Produk', 'Product Search'), text('Upload Gambar', 'Image Upload'), text('WhatsApp Order'), text('Dashboard Ringkasan', 'Summary Dashboard')] },
  { id: 'enterprise', name: 'Enterprise', price: null, revisions: 3, delivery: text('14–30 Hari Kerja atau menyesuaikan kompleksitas', '14–30 Business Days or based on complexity'),
    suitable: text('E-Commerce'), pages: text('Dashboard + Website'), sections: text('—'), design: text('Premium'), summary: text('E-Commerce'),
    features: [text('Dashboard Admin Lengkap', 'Full Admin Dashboard'), text('Manajemen Produk', 'Product Management'), text('Kategori Produk', 'Product Categories'), text('Keranjang Belanja', 'Shopping Cart'), text('Checkout'), text('Invoice PDF', 'PDF Invoice'), text('Payment Gateway'), text('Manajemen Pesanan', 'Order Management'), text('Manajemen Pelanggan', 'Customer Management'), text('Voucher Diskon', 'Discount Vouchers')] },
  { id: 'custom', name: 'Custom Solution', price: null, revisions: 3, delivery: text('Menyesuaikan Kompleksitas', 'Based on Complexity'),
    suitable: text('Sistem Custom', 'Custom System'), pages: text('Menyesuaikan', 'Tailored'), sections: text('—'), design: text('Custom'), summary: text('Sesuai Kebutuhan', 'As Required'),
    features: [text('ERP'), text('CRM'), text('WMS'), text('LMS'), text('Sistem Reservasi', 'Reservation System'), text('Sistem Booking', 'Booking System'), text('Marketplace'), text('Dashboard Internal', 'Internal Dashboard')],
    deliverables: [text('Analisis Kebutuhan', 'Requirements Analysis'), text('Perancangan Solusi', 'Solution Planning'), text('Desain UI/UX Custom', 'Custom UI/UX Design'), text('Pengembangan Custom', 'Custom Development'), text('Dashboard Admin (jika dibutuhkan)', 'Admin Dashboard (if needed)'), text('Dokumentasi Dasar', 'Basic Documentation')] },
] as const;

export const domainText: Text = text('Domain 1 Tahun: .my.id untuk Spark Lite; .com untuk Spark ke atas.', '1 Year Domain: .my.id for Spark Lite; .com for Spark and above.');
export const included = [
  domainText, text('SSL / HTTPS'), text('Mobile Responsive', 'Mobile Responsive'), text('Optimasi Performa Dasar', 'Basic Performance Optimization'), text('Integrasi WhatsApp', 'WhatsApp Integration'), text('SEO On-Page Dasar', 'Basic On-Page SEO'), text('Konsultasi Gratis', 'Free Consultation'),
] as const;
const includedDescriptions: readonly Text[] = [
  text('Domain sesuai paket, termasuk untuk tahun pertama.', 'Package domain included for the first year.'),
  text('Website menggunakan koneksi HTTPS dengan SSL.', 'The website uses an HTTPS connection with SSL.'),
  text('Tampilan menyesuaikan ukuran layar perangkat.', 'The layout adapts to device screen sizes.'),
  text('Optimasi dasar untuk performa website.', 'Basic optimization for website performance.'),
  text('Pengunjung dapat menghubungi bisnis melalui WhatsApp.', 'Visitors can contact the business through WhatsApp.'),
  text('Pengaturan SEO dasar pada halaman website.', 'Basic SEO configuration on website pages.'),
  text('Diskusikan kebutuhan website dan pilihan paket.', 'Discuss your website requirements and package options.'),
];

// Billing policy confirmed by the owner; unspecified amounts require consultation.
export const serviceTerms = {
  billing: text('Harga paket sekali bayar. Biaya tahunan terpisah; nominal dan cakupannya dikonsultasikan.', 'One-time package price. Annual fees are separate; consult us for amounts and coverage.'),
  payment: text('Konsultasikan uang muka (DP), termin, pelunasan, dan metode pembayaran sebelum pemesanan.', 'Consult us about the deposit, installments, final payment, and payment methods before ordering.'),
  hosting: text('Konsultasikan kebutuhan hosting, cakupan yang termasuk, durasi layanan, dan biaya tahunannya sebelum pemesanan.', 'Consult us about hosting requirements, included coverage, service duration, and annual fees before ordering.'),
  annual: text('Domain termasuk 1 tahun sesuai paket. Konsultasikan biaya perpanjangan domain, hosting, serta rincian biaya tahunan.', 'A domain is included for 1 year according to the package. Consult us about domain renewal, hosting, and annual fee details.'),
  support: text('Konsultasikan cakupan maintenance, biaya, garansi, dan support setelah serah terima sebelum pemesanan.', 'Consult us about maintenance coverage, fees, warranty, and support after handover before ordering.'),
} as const;

export const addons = [
  { name: text('Section tambahan', 'Additional section'), price: 100000, unit: text(' / section') },
  { name: text('Halaman tambahan', 'Additional page'), price: 350000, unit: text(' / halaman', ' / page') },
  { name: text('Multi Bahasa', 'Multilingual'), price: 500000 },
  { name: text('Blog / Artikel', 'Blog / Articles'), price: 400000 },
  { name: text('CMS WordPress'), price: 1000000 },
  { name: text('Form ke Email', 'Form to Email'), price: 0 },
  { name: text('Form ke Google Sheets', 'Form to Google Sheets'), price: 250000 },
  { name: text('Integrasi Payment Gateway', 'Payment Gateway Integration'), price: 750000, starting: true },
  { name: text('Domain Premium (.id, dll)', 'Premium Domain (.id, etc.)'), price: null },
  { name: text('Revisi tambahan', 'Additional revision'), price: 100000, unit: text(' / revisi', ' / revision') },
  { name: text('Prioritas Pengerjaan', 'Priority Delivery'), price: 500000, starting: true },
] as const;

export function addonPrice(addon: typeof addons[number], lang: CatalogLocale): string {
  if (addon.price === null) return lang === 'id' ? 'Selisih harga domain' : 'Domain price difference';
  if (addon.price === 0) return lang === 'id' ? 'Gratis' : 'Free';
  return `${'starting' in addon && addon.starting ? (lang === 'id' ? 'Mulai ' : 'From ') : ''}${formatRupiah(addon.price)}${'unit' in addon ? localize(addon.unit, lang) : ''}`;
}

export type CatalogKey = `pkg.${string}` | `pricing.comp.${'suitable' | 'pages' | 'sections' | 'design' | 'features' | 'del'}.${string}` | `pricing.inc.${number}.${'title' | 'desc'}` | `pricing.addon.${number}.${'name' | 'price'}` | 'pricing.faq.2.a' | 'faq.a9' | 'pricing.faq.6.a' | 'faq.a7' | 'pricing.faq.1.a' | 'faq.a16' | 'pricing.website.note2' | 'pricing.website.note1' | 'pricing.billing.label' | 'pricing.faq.4.a' | 'faq.a12' | 'faq.a13' | 'faq.a14' | 'faq.a15' | 'faq.a17' | 'faq.a18' | 'faq.a20' | 'faq.a21' | 'tentang.why.6.desc' | 'meta.pricing.description';
export function catalogTranslations(lang: CatalogLocale): Record<CatalogKey, string> {
  const result: Record<string, string> = {};
  for (const plan of packages) {
    const prefix = `pkg.${plan.id}`;
    const price = plan.price === null ? (lang === 'id' ? 'Konsultasi Harga' : 'Price Consultation') : `${lang === 'id' ? 'Mulai ' : 'From '}${formatRupiah(plan.price)}`;
    result[`${prefix}.name`] = plan.name;
    result[`${prefix}.price`] = price;
    result[`${prefix}.option`] = `${plan.name} — ${price}${plan.price === null ? '' : (lang === 'id' ? ' (sekali bayar)' : ' (one-time)')}`;
    result[`${prefix}.tagline`] = localize(plan.suitable, lang);
    result[`${prefix}.description`] = `${localize(plan.pages, lang)} · ${localize(plan.summary, lang)}`;
    result[`${prefix}.btn`] = `${lang === 'id' ? 'Konsultasi Paket' : 'Discuss Package'} ${plan.name}`;
    result[`${prefix}.rev`] = `${plan.revisions}x ${lang === 'id' ? 'Revisi' : 'Revisions'}`;
    result[`${prefix}.del`] = localize(plan.delivery, lang);
    result[`${prefix}.wa`] = lang === 'id' ? `Halo Galacode, saya tertarik dengan paket ${plan.name} (${price}). Boleh konsultasi mengenai kebutuhan website saya?` : `Hi Galacode, I'm interested in ${plan.name} (${price}). Could we discuss my website requirements?`;
    const groups = [plan.features, ...('deliverables' in plan ? [plan.deliverables] : [])];
    groups.forEach((items, index) => {
      result[`${prefix}.g${index}`] = index === 0 ? (plan.id === 'custom' ? (lang === 'id' ? 'Contoh Proyek' : 'Example Projects') : (lang === 'id' ? 'Fitur' : 'Features')) : (lang === 'id' ? 'Yang Didapatkan' : 'Deliverables');
      items.forEach((item, i) => result[`${prefix}.g${index}.f${i}`] = localize(item, lang));
    });
    for (const field of ['suitable', 'pages', 'sections', 'design'] as const) result[`pricing.comp.${field}.${plan.id}`] = localize(plan[field], lang);
    result[`pricing.comp.features.${plan.id}`] = localize(plan.summary, lang);
    result[`pricing.comp.del.${plan.id}`] = localize(plan.delivery, lang);
  }
  included.forEach((value, i) => {
    result[`pricing.inc.${i + 1}.title`] = localize(value, lang);
    result[`pricing.inc.${i + 1}.desc`] = localize(includedDescriptions[i], lang);
  });
  addons.forEach((addon, i) => {
    result[`pricing.addon.${i}.name`] = localize(addon.name, lang);
    result[`pricing.addon.${i}.price`] = addonPrice(addon, lang);
  });
  const timelines = packages.map(plan => `${plan.name}: ${localize(plan.delivery, lang)}`).join('; ') + '.';
  const revisions = packages.map(plan => `${plan.name}: ${plan.revisions}x`).join('; ') + (lang === 'id' ? '. Revisi tambahan: ' : '. Additional revisions: ') + addonPrice(addons[9], lang) + '.';
  result['pricing.faq.2.a'] = result['faq.a9'] = timelines;
  result['pricing.faq.6.a'] = result['faq.a7'] = revisions;
  result['pricing.faq.1.a'] = included.map(item => localize(item, lang)).join('; ') + '.';
  result['faq.a16'] = result['pricing.website.note2'] = localize(domainText, lang);
  result['pricing.billing.label'] = lang === 'id' ? 'Sekali bayar · biaya tahunan terpisah' : 'One-time · annual fees separate';
  result['pricing.website.note1'] = localize(serviceTerms.billing, lang) + ' ' + localize(serviceTerms.payment, lang) + ' ' + localize(serviceTerms.annual, lang);
  result['pricing.faq.4.a'] = localize(domainText, lang) + ' ' + localize(serviceTerms.hosting, lang) + ' ' + localize(serviceTerms.annual, lang);
  for (const key of ['faq.a12', 'faq.a13', 'faq.a14']) result[key] = localize(serviceTerms.payment, lang);
  result['faq.a15'] = lang === 'id' ? 'Konsultasikan penerbitan invoice dan administrasi pembayaran sebelum pemesanan.' : 'Consult us about invoicing and payment administration before ordering.';
  result['faq.a17'] = localize(serviceTerms.hosting, lang);
  result['faq.a18'] = lang === 'id' ? 'Konsultasikan pendaftaran, kepemilikan, dan akses pengelolaan domain sebelum pemesanan.' : 'Consult us about domain registration, ownership, and management access before ordering.';
  for (const key of ['faq.a20', 'faq.a21', 'tentang.why.6.desc']) result[key] = localize(serviceTerms.support, lang);
  result['meta.pricing.description'] = lang === 'id' ? `Paket website Indonesia mulai ${formatRupiah(packages[0].price)}, sekali bayar. Bandingkan fitur dan add-on GALACODE. Biaya tahunan dikonsultasikan.` : `Indonesia website packages from ${formatRupiah(packages[0].price)}, one-time. Compare GALACODE features and add-ons. Consult us about annual fees.`;
  return result as Record<CatalogKey, string>;
}
