"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { ORDER_OPTIONS } from "@/lib/kalimantan-data";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";

export function WhatsAppOrderConfigurator() {
  const [selectedType, setSelectedType] = useState(ORDER_OPTIONS.types[0]);
  const [selectedLocation, setSelectedLocation] = useState(
    ORDER_OPTIONS.locations[0]
  );
  const [selectedSize, setSelectedSize] = useState(ORDER_OPTIONS.sizes[1]);
  const [selectedPitch, setSelectedPitch] = useState(ORDER_OPTIONS.pitches[1]);
  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");

  const previewMessage = useMemo(() => {
    const lines = [
      "Halo Distributor Videotron Kalimantan, saya ingin meminta penawaran RAB LED Videotron dengan rincian berikut:",
      "",
      `- Jenis Videotron: ${selectedType}`,
      `- Lokasi Pemasangan: ${selectedLocation}`,
      `- Perkiraan Ukuran: ${selectedSize}`,
      `- Pixel Pitch: ${selectedPitch}`,
    ];
    const cleanName = customerName.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 100);
    const cleanNotes = notes.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 250);
    if (cleanName) {
      lines.push(`- Nama / Instansi: ${cleanName}`);
    }
    if (cleanNotes) {
      lines.push(`- Catatan Tambahan: ${cleanNotes}`);
    }
    lines.push(
      "",
      "Mohon informasi estimasi harga dan jadwal konsultasinya. Terima kasih."
    );
    return lines.join("\n");
  }, [
    selectedType,
    selectedLocation,
    selectedSize,
    selectedPitch,
    customerName,
    notes,
  ]);

  const waUrl = buildWhatsAppUrl(previewMessage);

  return (
    <section
      id="pemesanan"
      className="border-b border-[#e2e0d8] bg-[#f6f5f1] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-b border-[#d8d5cc] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#c2410c]">
              Pemesanan &amp; Penawaran
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#121417] sm:text-4xl">
              Pesan &amp; Minta Penawaran Harga via WhatsApp
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#474d56] lg:col-span-5">
            Tentukan perkiraan jenis, lokasi, dan ukuran layar. Rincian pesan
            terbentuk otomatis dan langsung siap dikirim ke tim kami di{" "}
            <span className="font-semibold text-[#121417]">
              {siteConfig.whatsappDisplay}
            </span>
            .
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Form Card */}
          <div className="space-y-5 rounded-lg border border-[#dcd9d0] bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#474d56]">
                  Jenis Videotron
                </span>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full rounded-md border border-[#d4d1c7] bg-[#faf9f6] px-3.5 py-3 text-sm font-medium text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
                >
                  {ORDER_OPTIONS.types.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#474d56]">
                  Kota / Provinsi
                </span>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full rounded-md border border-[#d4d1c7] bg-[#faf9f6] px-3.5 py-3 text-sm font-medium text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
                >
                  {ORDER_OPTIONS.locations.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#474d56]">
                  Perkiraan Ukuran
                </span>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full rounded-md border border-[#d4d1c7] bg-[#faf9f6] px-3.5 py-3 text-sm font-medium text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
                >
                  {ORDER_OPTIONS.sizes.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#474d56]">
                  Pixel Pitch
                </span>
                <select
                  value={selectedPitch}
                  onChange={(e) => setSelectedPitch(e.target.value)}
                  className="w-full rounded-md border border-[#d4d1c7] bg-[#faf9f6] px-3.5 py-3 text-sm font-medium text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
                >
                  {ORDER_OPTIONS.pitches.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#474d56]">
                  Nama / Instansi{" "}
                  <span className="font-normal text-[#828791]">(opsional)</span>
                </span>
                <input
                  type="text"
                  maxLength={100}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Misal: PT Karya Mandiri / Diskominfo"
                  className="w-full rounded-md border border-[#d4d1c7] bg-[#faf9f6] px-3.5 py-3 text-sm text-[#121417] placeholder:text-[#969ba5] outline-none transition-colors focus:border-[#121417] focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#474d56]">
                  Catatan Tambahan{" "}
                  <span className="font-normal text-[#828791]">(opsional)</span>
                </span>
                <input
                  type="text"
                  maxLength={250}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Misal: termasuk tiang monopole / target waktu"
                  className="w-full rounded-md border border-[#d4d1c7] bg-[#faf9f6] px-3.5 py-3 text-sm text-[#121417] placeholder:text-[#969ba5] outline-none transition-colors focus:border-[#121417] focus:bg-white"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#e2e0d8] pt-4 text-xs font-medium text-[#474d56]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#15803d]" strokeWidth={2.5} />
                Konsultasi Gratis
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#15803d]" strokeWidth={2.5} />
                RAB Transparan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#15803d]" strokeWidth={2.5} />
                Dukungan Seluruh Kalimantan
              </span>
            </div>
          </div>

          {/* Summary Panel */}
          <div className="rounded-lg border border-[#dcd9d0] bg-white p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#e2e0d8] pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6e747e]">
                  Detail Pesanan WhatsApp
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#121417]">
                  Tujuan: {siteConfig.whatsappDisplay}
                </p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#e8f5ec] text-[#15803d]">
                <MessageCircle className="h-5 w-5" strokeWidth={2.1} />
              </span>
            </div>

            <div className="mt-4 rounded-md border border-[#cfe5d6] bg-[#f0f7f2] p-4 text-xs leading-relaxed text-[#1d2d23] whitespace-pre-line">
              {previewMessage}
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-between rounded-md bg-[#15803d] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                Kirim Pesan ke WhatsApp
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <p className="mt-3 text-xs text-[#6e747e]">
              Isi pesan dapat disesuaikan kembali di aplikasi WhatsApp sebelum
              dikirim.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
