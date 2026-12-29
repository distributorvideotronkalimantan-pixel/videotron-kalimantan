import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";

const heroSpecs = [
  { label: "Outdoor", value: "P4 – P10 • IP65" },
  { label: "Indoor", value: "P1.2 – P3 • Seamless" },
  { label: "Cakupan", value: "5 Provinsi & IKN" },
  { label: "Garansi", value: "Hingga 3 Tahun" },
];

export function HeroSection() {
  const waUrl = buildWhatsAppUrl(
    "Halo Distributor Videotron Kalimantan, saya ingin konsultasi jasa pembuatan Videotron & meminta estimasi harga. Terima kasih."
  );

  return (
    <section
      id="beranda"
      className="border-b border-[#e2e0d8] bg-[#f6f5f1] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#c2410c]">
              Spesialis LED Display &bull; Seluruh Kalimantan
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#121417] sm:text-5xl lg:text-[54px]">
              Jasa Pembuatan &amp; Pemasangan Videotron di Seluruh Kalimantan.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#474d56] sm:text-lg">
              Perancangan, pengadaan, fabrikasi struktur baja SNI, hingga
              instalasi LED Videotron Outdoor, Indoor, Event, dan Digital Totem
              untuk instansi, BUMN, perhotelan, serta perusahaan di Kaltim, IKN
              Nusantara, Kalsel, Kalbar, Kalteng, dan Kaltara.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#15803d] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] sm:text-[15px]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                Konsultasi via WhatsApp
              </a>
              <Link
                href="/#portofolio"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#121417] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#121417] transition-colors hover:bg-[#121417] hover:text-white sm:text-[15px]"
              >
                Lihat Portofolio
                <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6e747e]">
              WhatsApp Langsung: {siteConfig.whatsappDisplay} &bull; Konsultasi &amp; RAB Gratis
            </p>
          </div>

          {/* Gallery-Matted Visual Column */}
          <div className="lg:col-span-6">
            <figure className="rounded-lg border border-[#dcd9d0] bg-white p-2.5 shadow-[0_2px_16px_rgba(18,20,23,0.05)] sm:p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#121417]">
                <Image
                  src="/images/hero-videotron.jpg"
                  alt="Billboard LED Videotron Outdoor ukuran besar di jalur protokol perkotaan"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 pb-1 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#474d56]">
                <span className="font-semibold text-[#121417]">
                  Outdoor Pylon P5 &bull; Jalur Protokol
                </span>
                <span>IP65 &bull; 6.500 Nits &bull; 3.840 Hz</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Architectural Spec Ledger Strip */}
        <dl className="mt-14 grid grid-cols-2 border-t border-[#d8d5cc] pt-6 sm:grid-cols-4 lg:mt-16">
          {heroSpecs.map((spec, idx) => (
            <div
              key={spec.label}
              className={`py-3 ${
                idx > 0 ? "sm:border-l sm:border-[#d8d5cc] sm:pl-6" : ""
              } ${idx % 2 === 1 ? "border-l border-[#d8d5cc] pl-5 sm:pl-6" : "pr-4"}`}
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6e747e]">
                {spec.label}
              </dt>
              <dd className="mt-1 text-base font-bold tracking-tight text-[#121417] sm:text-lg">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
