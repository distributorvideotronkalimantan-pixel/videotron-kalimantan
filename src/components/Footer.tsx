import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PROVINCES } from "@/lib/kalimantan-data";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";

export function Footer() {
  const waUrl = buildWhatsAppUrl();

  return (
    <footer className="bg-[#121417] text-[#b2b8c2]">
      {/* Architectural Inquiry Strip */}
      <div className="border-b border-[#262a31]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ea580c]">
              Mulai Konsultasi Proyek
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Butuh Penawaran Harga Videotron untuk Lokasi Anda di Kalimantan?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9fa6b2] sm:text-base">
              Sampaikan lokasi kota dan perkiraan ukuran layar melalui WhatsApp
              untuk mendapatkan rekomendasi spesifikasi serta rincian RAB.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-md bg-[#15803d] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] sm:text-[15px]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
            Hubungi via WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white font-mono text-xs font-semibold tracking-wider text-[#121417]">
                DVK
              </span>
              <span className="text-[15px] font-extrabold tracking-tight">
                Videotron Kalimantan
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#8c93a0]">
              {siteConfig.tagline}. Melayani pengadaan, fabrikasi struktur, dan
              pemasangan di Kalimantan Timur, IKN Nusantara, Kalimantan Selatan,
              Kalimantan Barat, Kalimantan Tengah, dan Kalimantan Utara.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#beranda" className="transition-colors hover:text-white">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/#layanan" className="transition-colors hover:text-white">
                  Produk &amp; Solusi
                </Link>
              </li>
              <li>
                <Link href="/#portofolio" className="transition-colors hover:text-white">
                  Portofolio Proyek
                </Link>
              </li>
              <li>
                <Link href="/#pemesanan" className="transition-colors hover:text-white">
                  Pemesanan &amp; Penawaran
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition-colors hover:text-white">
                  Pertanyaan Umum
                </Link>
              </li>
            </ul>
          </div>

          {/* Regions */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Wilayah Layanan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PROVINCES.map((prov) => (
                <li key={prov.slug}>
                  <Link
                    href={`/wilayah/${prov.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    Videotron {prov.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#9fa6b2]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#4ade80]" />
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#b2b8c2]" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#727986]">
              {siteConfig.serviceHours}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#262a31] pt-8 text-xs text-[#727986] sm:flex-row">
          <p>
            © 2026 {siteConfig.name}. Seluruh hak cipta dilindungi.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em]">
            LED Display Engineering &bull; Kalimantan
          </p>
        </div>
      </div>
    </footer>
  );
}
