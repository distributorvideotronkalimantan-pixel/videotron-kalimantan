"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/lib/kalimantan-data";
import { buildWhatsAppUrl } from "@/lib/site-config";

const categories = ["Semua", "Outdoor", "Indoor", "Event & Stage", "Instalasi"] as const;
type FilterCategory = (typeof categories)[number];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("Semua");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeFilter === "Semua"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="portofolio"
      className="border-b border-[#262a31] bg-[#121417] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#262a31] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#ea580c]">
              Portofolio &amp; Referensi
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
              Dokumentasi &amp; Konsep Instalasi Videotron
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#a7adb8]">
              Pilih kategori untuk menelusuri model pemasangan outdoor, indoor,
              panggung event, hingga perakitan struktur.
            </p>
          </div>

          {/* Underlined Editorial Filter Tabs */}
          <div
            className="flex flex-wrap gap-6"
            role="tablist"
            aria-label="Filter kategori portofolio"
          >
            {categories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(cat)}
                  className={`border-b-2 pb-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "border-[#ea580c] text-white"
                      : "border-transparent text-[#8c93a0] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lookbook Photo Grid */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[#2a2f37] bg-[#1a1e24]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#989fab]">
                <span>
                  {item.location} &bull; {item.pixelPitch}
                </span>
                <span className="text-[#ea580c]">{item.size}</span>
              </div>

              <div className="mt-1.5 flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#fdba74]">
                  {item.title}
                </h3>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#727986] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </div>

              <p className="mt-1 text-xs text-[#8c93a0]">{item.province}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-[#2d323b] bg-[#121417] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Tutup tampilan foto"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-[#121417]/90 text-white transition-colors hover:bg-white hover:text-[#121417]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-black">
              <Image
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ea580c]">
                {selectedItem.category} &bull; {selectedItem.location},{" "}
                {selectedItem.province} &bull; {selectedItem.size} (
                {selectedItem.pixelPitch})
              </p>

              <h3
                id="lightbox-title"
                className="mt-2 text-2xl font-bold tracking-tight text-white"
              >
                {selectedItem.title}
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b2b8c2]">
                {selectedItem.description}
              </p>

              <div className="mt-6 flex flex-col gap-3 border-t border-[#262a31] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={buildWhatsAppUrl(
                    `Halo Distributor Videotron Kalimantan, saya tertarik dengan model "${selectedItem.title}" (${selectedItem.pixelPitch}, ukuran ${selectedItem.size}). Mohon info estimasi harga.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#15803d] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                  Pesan Model Serupa via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="rounded-md border border-[#343a44] px-5 py-3 text-sm font-semibold text-[#d1d5dc] transition-colors hover:border-white hover:text-white"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
