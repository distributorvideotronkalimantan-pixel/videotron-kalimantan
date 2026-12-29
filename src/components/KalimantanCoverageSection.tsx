import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { FEATURED_CITIES, PROVINCES } from "@/lib/kalimantan-data";
import { buildWhatsAppUrl } from "@/lib/site-config";

const provinceCodes: Record<string, string> = {
  "kalimantan-timur": "KALTIM / IKN",
  "kalimantan-selatan": "KALSEL",
  "kalimantan-barat": "KALBAR",
  "kalimantan-tengah": "KALTENG",
  "kalimantan-utara": "KALTARA",
};

export function KalimantanCoverageSection() {
  return (
    <section
      id="wilayah"
      className="border-b border-[#e2e0d8] bg-[#f6f5f1] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-b border-[#d8d5cc] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#c2410c]">
              Cakupan Kalimantan
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#121417] sm:text-4xl">
              Layanan Pengiriman &amp; Instalasi di 5 Provinsi &amp; IKN
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#474d56] lg:col-span-5">
            Melayani proyek perkotaan, kawasan industri, area site tambang,
            perkebunan, pelabuhan, dan instansi daerah di seluruh Pulau
            Kalimantan.
          </p>
        </div>

        {/* Province Directory Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROVINCES.map((prov) => (
            <article
              key={prov.slug}
              className="flex flex-col rounded-lg border border-[#dcd9d0] bg-white p-6 transition-colors hover:border-[#121417]/40"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="font-semibold text-[#c2410c]">
                  {provinceCodes[prov.slug] ?? prov.shortName}
                </span>
                <span className="text-[#6e747e]">
                  {prov.cities.length} Area
                </span>
              </div>

              <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#121417]">
                {prov.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#474d56]">
                {prov.heroSummary}
              </p>

              <p className="mt-4 text-xs leading-relaxed text-[#6e747e]">
                <span className="font-semibold text-[#121417]">Area:</span>{" "}
                {prov.cities.slice(0, 6).join(", ")}
                {prov.cities.length > 6
                  ? `, +${prov.cities.length - 6} wilayah lainnya.`
                  : "."}
              </p>

              <div className="mt-auto pt-5">
                <div className="flex items-center justify-between gap-3 border-t border-[#e8e6df] pt-4">
                  <Link
                    href={`/wilayah/${prov.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#121417] transition-colors hover:text-[#c2410c]"
                  >
                    Lihat Detail {prov.shortName}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Halo Distributor Videotron Kalimantan, saya ingin konsultasi pemasangan Videotron untuk area ${prov.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#15803d] transition-colors hover:text-[#166534]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}

          {/* Direct Inquiry Card */}
          <div className="flex flex-col justify-between rounded-lg border border-[#121417] bg-[#121417] p-6 text-white">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ea580c]">
                Kargo Terproteksi
              </p>
              <h3 className="mt-2.5 text-xl font-bold tracking-tight">
                Lokasi Kabupaten atau Site Lain?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#b2b8c2]">
                Tim kami tetap dapat melayani pengiriman peti kayu berasuransi
                dan penjadwalan instalasi ke area tambang, perkebunan, maupun
                perbatasan di Kalimantan.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                "Halo Distributor Videotron Kalimantan, apakah melayani pengiriman & pemasangan Videotron ke lokasi saya di Kalimantan?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-between rounded-md bg-[#15803d] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Cek Jangkauan Lokasi
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* City Index Links */}
        <div className="mt-10 border-t border-[#d8d5cc] pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6e747e]">
            Indeks Halaman Kota Utama Kalimantan
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {FEATURED_CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/wilayah/${city.slug}`}
                className="rounded-md border border-[#d4d1c7] bg-white px-3.5 py-2 text-xs font-semibold text-[#121417] transition-colors hover:border-[#121417] hover:bg-[#121417] hover:text-white sm:text-sm"
              >
                Videotron {city.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
