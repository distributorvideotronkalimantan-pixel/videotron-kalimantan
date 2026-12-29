import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { siteConfig } from "@/lib/site-config";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f6f5f1",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default:
      "Jasa Pembuatan & Pemasangan Videotron Kalimantan | Outdoor, Indoor & Event",
    template: "%s | Distributor Videotron Kalimantan",
  },
  description:
    "Distributor & jasa pembuatan LED Videotron Outdoor, Indoor, Event & Digital Totem bergaransi resmi di seluruh Kalimantan: Kaltim (Balikpapan, Samarinda, IKN Nusantara, Bontang), Kalsel (Banjarmasin, Banjarbaru), Kalbar (Pontianak, Singkawang, Ketapang), Kalteng (Palangka Raya, Sampit), dan Kaltara (Tarakan, Tanjung Selor).",
  keywords: [
    "jasa pembuatan videotron kalimantan",
    "distributor videotron kalimantan",
    "jual videotron kalimantan",
    "pasang videotron kalimantan",
    "harga videotron kalimantan",
    "videotron balikpapan",
    "videotron samarinda",
    "videotron ikn nusantara",
    "videotron bontang",
    "videotron banjarmasin",
    "videotron banjarbaru",
    "videotron pontianak",
    "videotron singkawang",
    "videotron ketapang",
    "videotron palangka raya",
    "videotron sampit",
    "videotron tarakan",
    "videotron tanjung selor",
    "videotron outdoor kalimantan",
    "videotron indoor kalimantan",
    "led display kalimantan",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: "Jasa Pembuatan & Pemasangan Videotron Seluruh Kalimantan",
    description:
      "Solusi LED Videotron Indoor, Outdoor, Event & Digital Totem bergaransi resmi untuk Kaltim, IKN Nusantara, Kalsel, Kalbar, Kalteng, dan Kaltara. Pesan & konsultasi via WhatsApp.",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 675,
        alt: "LED Videotron Outdoor Distributor Videotron Kalimantan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Pembuatan Videotron Kalimantan | Indoor & Outdoor",
    description:
      "Distributor LED Videotron melayani seluruh 5 provinsi di Kalimantan & IKN Nusantara. Konsultasi gratis via WhatsApp.",
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${manrope.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#f6f5f1] text-[#121417] antialiased selection:bg-[#121417] selection:text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
