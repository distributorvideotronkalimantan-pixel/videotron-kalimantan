// Konfigurasi utama website Distributor Videotron Kalimantan.
// PENTING: Nomor WhatsApp dan alamat kantor di bawah ini adalah DATA DUMMY.
// Silakan ganti dengan nomor WhatsApp dan alamat resmi Anda sebelum rilis produksi.

export const siteConfig = {
  name: "Distributor Videotron Kalimantan",
  shortName: "Videotron Kalimantan",
  tagline:
    "Spesialis Jasa Pembuatan, Jual & Pemasangan LED Videotron Se-Kalimantan",
  description:
    "Jasa pembuatan, penjualan, dan pemasangan LED Videotron Indoor, Outdoor, Event & Digital Totem bergaransi resmi untuk seluruh wilayah Kalimantan: Kaltim & IKN, Kalsel, Kalbar, Kalteng, dan Kaltara.",
  // Ganti nomor dummy di bawah ini dengan nomor WhatsApp bisnis (format 628xxx tanpa tanda + atau spasi)
  whatsappNumber: "6281234567890",
  whatsappDisplay: "+62 812-3456-7890",
  email: "distributorvideotron.kalimantan@gmail.com",
  // Alamat dummy untuk ditampilkan di footer & schema LocalBusiness
  address: "Jl. Jenderal Sudirman No. 88, Balikpapan, Kalimantan Timur (Alamat Dummy)",
  serviceHours: "Senin – Sabtu, 08.00 – 18.00 WITA (Konsultasi WA 24/7)",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://distributorvideotronkalimantan.com"
  ).replace(/\/$/, ""),
  ogImage: "/images/og-videotron-kalimantan.jpg",
  defaultWhatsAppMessage:
    "Halo Distributor Videotron Kalimantan, saya ingin konsultasi pembuatan & estimasi harga LED Videotron. Mohon informasi selengkapnya.",
};

export function buildWhatsAppUrl(message?: string): string {
  const finalMessage = message?.trim() || siteConfig.defaultWhatsAppMessage;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    finalMessage
  )}`;
}
