import Image from "next/image";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { PRODUCTS } from "@/lib/kalimantan-data";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function ProductCatalog() {
  return (
    <section
      id="layanan"
      className="border-b border-[#e2e0d8] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-b border-[#e2e0d8] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#c2410c]">
              Produk &amp; Solusi
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#121417] sm:text-4xl">
              Pilihan Sistem LED Videotron Sesuai Kebutuhan Lokasi
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#474d56] lg:col-span-5">
            Setiap unit dirakit menyesuaikan jarak pandang, kondisi cahaya,
            serta struktur pemasangan—dari reklame jalan raya hingga ruang rapat
            resolusi tinggi.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#e2e0d8] bg-[#faf9f6] transition-colors hover:border-[#121417]/40"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#e2e0d8] bg-[#121417]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-[#c2410c] font-medium">
                    {product.category}
                  </span>
                  <span className="rounded bg-[#efede7] px-2 py-0.5 text-[#121417] font-medium">
                    {product.pitchRange}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#121417]">
                  {product.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#474d56]">
                  {product.summary}
                </p>

                {/* Architectural Spec Table */}
                <dl className="mt-5 grid grid-cols-1 divide-y divide-[#e2e0d8] border-y border-[#e2e0d8] text-xs sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="py-3 sm:pr-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6e747e]">
                      Brightness
                    </dt>
                    <dd className="mt-1 font-semibold text-[#121417]">
                      {product.brightness}
                    </dd>
                  </div>
                  <div className="py-3 sm:px-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6e747e]">
                      Proteksi
                    </dt>
                    <dd className="mt-1 font-semibold text-[#121417]">
                      {product.protection}
                    </dd>
                  </div>
                  <div className="py-3 sm:pl-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6e747e]">
                      Refresh Rate
                    </dt>
                    <dd className="mt-1 font-semibold text-[#121417]">
                      {product.refreshRate}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2 text-sm text-[#474d56]">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c2410c]" strokeWidth={2.4} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs text-[#6e747e]">
                  <span className="font-semibold text-[#121417]">Aplikasi:</span>{" "}
                  {product.idealFor}
                </p>

                <div className="mt-6 pt-5 border-t border-[#e2e0d8]">
                  <a
                    href={buildWhatsAppUrl(product.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-md bg-[#15803d] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                      Tanya Harga {product.name}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
