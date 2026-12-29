// Konfigurasi utama website Distributor Videotron Kalimantan.
// Ganti whatsappNumber, email, dan address dengan data resmi sebelum rilis produksi.

export const siteConfig = {
  name: "Distributor Videotron Kalimantan",
  shortName: "Videotron Kalimantan",
  tagline:
    "Spesialis Jasa Pembuatan, Jual & Pemasangan LED Videotron Se-Kalimantan",
  description:
    "Jasa pembuatan, penjualan, dan pemasangan LED Videotron Indoor, Outdoor, Event & Digital Totem bergaransi resmi untuk seluruh wilayah Kalimantan: Kaltim & IKN, Kalsel, Kalbar, Kalteng, dan Kaltara.",
  whatsappNumber: "6281234567890",
  whatsappDisplay: "+62 812-3456-7890",
  email: "distributorvideotron.kalimantan@gmail.com",
  address: "Jl. Jenderal Sudirman No. 88, Balikpapan, Kalimantan Timur",
  serviceHours: "Senin – Sabtu, 08.00 – 18.00 WITA",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://distributorvideotronkalimantan.com"
  ).replace(/\/$/, ""),
  ogImage: "/images/og-videotron-kalimantan.jpg",
  defaultWhatsAppMessage:
    "Halo Distributor Videotron Kalimantan, saya ingin konsultasi pembuatan & estimasi harga LED Videotron. Mohon informasi selengkapnya.",
};

export function buildWhatsAppUrl(message?: string): string {
  const safePhone = siteConfig.whatsappNumber.replace(/\D/g, "");
  const rawMessage = message?.trim() || siteConfig.defaultWhatsAppMessage;
  // Hapus karakter kontrol berbahaya selain newline (\n) dan batasi panjang pesan.
  const safeMessage = rawMessage
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "")
    .slice(0, 1000);
  return `https://wa.me/${safePhone}?text=${encodeURIComponent(safeMessage)}`;
}
