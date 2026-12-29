import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  MessageCircle,
  Truck,
} from "lucide-react";
import {
  ALL_WILAYAH,
  GALLERY_ITEMS,
  PRODUCTS,
  PROVINCES,
  getWilayahBySlug,
} from "@/lib/kalimantan-data";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/JsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_WILAYAH.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const wilayah = getWilayahBySlug(slug);
  if (!wilayah) return {};

  const url = `${siteConfig.siteUrl}/wilayah/${wilayah.slug}`;

  return {
    title: wilayah.seoTitle,
    description: wilayah.seoDescription,
    keywords: [
      `videotron ${wilayah.name.toLowerCase()}`,
      `jasa pembuatan videotron ${wilayah.shortName.toLowerCase()}`,
      `jual videotron ${wilayah.provinceName.toLowerCase()}`,
      `pasang videotron ${wilayah.name.toLowerCase()}`,
      ...wilayah.cities.map((c) => `videotron ${c.toLowerCase()}`),
    ],
    alternates: {
      canonical: `/wilayah/${wilayah.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url,
      siteName: siteConfig.name,
      title: wilayah.seoTitle,
      description: wilayah.seoDescription,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 675,
          alt: `Jasa Pembuatan Videotron di ${wilayah.name}`,
        },
      ],
    },
  };
}

export default async function WilayahPage({ params }: PageProps) {
  const { slug } = await params;
  const wilayah = getWilayahBySlug(slug);

  if (!wilayah) {
    notFound();
  }

  const waUrl = buildWhatsAppUrl(
    `Halo Distributor Videotron Kalimantan, saya membutuhkan jasa pembuatan / pemasangan LED Videotron untuk wilayah ${wilayah.name}. Mohon informasi spesifikasi dan estimasi harga.`
  );

  const relatedRegions = ALL_WILAYAH.filter((w) => w.slug !== wilayah.slug).slice(
    0,
    8
  );

  return (
    <>
      <JsonLd wilayah={wilayah} />

      {/* Localized Hero */}
      <section className="border-b border-[#e2e0d8] bg-[#f6f5f1] pt-10 pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6e747e]"
          >
            <Link href="/" className="transition-colors hover:text-[#121417]">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/#wilayah"
              className="transition-colors hover:text-[#121417]"
            >
              Wilayah Kalimantan
            </Link>
            {wilayah.provinceSlug && (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <Link
                  href={`/wilayah/${wilayah.provinceSlug}`}
                  className="transition-colors hover:text-[#121417]"
                >
                  {wilayah.provinceName}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#c2410c]">{wilayah.name}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#c2410c]">
                {wilayah.badge} &bull; {wilayah.provinceName}
              </p>

              <h1 className="mt-3 text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#121417] sm:text-4xl lg:text-5xl">
                Jasa Pembuatan &amp; Pemasangan Videotron di {wilayah.name}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#474d56] sm:text-lg">
                {wilayah.heroSummary}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#474d56]">
                {wilayah.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#c2410c]"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#15803d] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] sm:text-[15px]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                  Konsultasi WA Area {wilayah.shortName}
                </a>
                <Link
                  href="/#pemesanan"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#121417] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#121417] transition-colors hover:bg-[#121417] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Form Pemesanan
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-lg border border-[#dcd9d0] bg-white p-2.5 shadow-[0_2px_16px_rgba(18,20,23,0.05)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#121417]">
                  <Image
                    src="/images/hero-videotron.jpg"
                    alt={`Pemasangan LED Videotron Outdoor di ${wilayah.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-1 pb-1 pt-3 text-xs">
                  <p className="flex items-center gap-2 font-semibold text-[#121417]">
                    <Truck className="h-4 w-4 shrink-0 text-[#c2410c]" />
                    {wilayah.deliveryEstimate}
                  </p>
                  <p className="mt-1 text-[#6e747e]">{wilayah.surveyNote}</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Local Coverage & Industries */}
      <section className="border-b border-[#e2e0d8] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-[#e2e0d8] bg-[#faf9f6] p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c2410c]">
                Area Cakupan
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-[#121417]">
                Wilayah Layanan di {wilayah.name}
              </h2>
              <p className="mt-2 text-sm text-[#474d56]">
                Pengiriman modul, konstruksi baja, dan instalasi melayani:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {wilayah.cities.map((city) => (
                  <span
                    key={city}
                    className="rounded-md border border-[#d8d5cc] bg-white px-3 py-1.5 text-xs font-medium text-[#121417] sm:text-sm"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#e2e0d8] bg-[#faf9f6] p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c2410c]">
                Sektor Pengguna
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-[#121417]">
                Sektor yang Sering Kami Layani
              </h2>
              <p className="mt-2 text-sm text-[#474d56]">
                Rekomendasi spesifikasi LED Videotron menyesuaikan kebutuhan:
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {wilayah.localIndustries.map((industry) => (
                  <div
                    key={industry}
                    className="flex items-center gap-2.5 rounded-md border border-[#d8d5cc] bg-white px-4 py-3 text-sm font-semibold text-[#121417]"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#15803d]"
                      strokeWidth={2.5}
                    />
                    {industry}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Options */}
      <section className="border-b border-[#e2e0d8] bg-[#f6f5f1] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c2410c]">
              Pilihan Sistem
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#121417] sm:text-3xl">
              Produk Videotron untuk {wilayah.name}
            </h2>
            <p className="mt-2 text-sm text-[#474d56] sm:text-base">
              Seluruh tipe tersedia dengan ukuran custom dan paket terima beres
              (modul, controller, rangka SNI, instalasi, serta garansi).
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#dcd9d0] bg-white"
              >
                <div className="relative aspect-[16/10] w-full border-b border-[#e2e0d8]">
                  <Image
                    src={product.image}
                    alt={`${product.name} untuk wilayah ${wilayah.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#c2410c]">
                    {product.pitchRange}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#121417]">
                    {product.name}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#474d56]">
                    {product.summary}
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Halo Distributor Videotron Kalimantan, saya ingin tanya harga ${product.name} untuk lokasi ${wilayah.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#15803d] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Tanya Harga via WA
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview (Matte Charcoal) */}
      <section className="border-b border-[#262a31] bg-[#121417] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#262a31] pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ea580c]">
                Referensi Visual
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Contoh Referensi Instalasi
              </h2>
            </div>
            <Link
              href="/#portofolio"
              className="inline-flex items-center gap-1 text-sm font-semibold text-white transition-colors hover:text-[#fdba74]"
            >
              Lihat Semua Portofolio
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {GALLERY_ITEMS.slice(0, 3).map((item) => (
              <div key={item.id} className="flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[#2a2f37]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#ea580c]">
                  {item.pixelPitch} &bull; {item.size}
                </p>
                <p className="mt-1 text-base font-bold text-white">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighboring Regions */}
      <section className="border-b border-[#e2e0d8] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6e747e]">
            Wilayah Layanan Lainnya di Kalimantan
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {PROVINCES.filter((p) => p.slug !== wilayah.slug).map((p) => (
              <Link
                key={p.slug}
                href={`/wilayah/${p.slug}`}
                className="rounded-md border border-[#121417] bg-white px-3.5 py-2 text-xs font-semibold text-[#121417] transition-colors hover:bg-[#121417] hover:text-white sm:text-sm"
              >
                {p.name}
              </Link>
            ))}
            {relatedRegions
              .filter((r) => r.type === "city")
              .map((r) => (
                <Link
                  key={r.slug}
                  href={`/wilayah/${r.slug}`}
                  className="rounded-md border border-[#d4d1c7] bg-[#faf9f6] px-3.5 py-2 text-xs font-medium text-[#474d56] transition-colors hover:border-[#121417] hover:text-[#121417] sm:text-sm"
                >
                  Videotron {r.name}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
