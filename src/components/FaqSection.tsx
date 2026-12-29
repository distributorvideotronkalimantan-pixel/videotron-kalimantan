"use client";

import { useState } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/kalimantan-data";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-[#e2e0d8] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Intro Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#c2410c]">
                Pertanyaan Umum
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#121417] sm:text-4xl">
                Hal yang Sering Ditanyakan
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#474d56] sm:text-base">
                Ringkasan informasi mengenai spesifikasi, cakupan pengiriman
                Kalimantan, konstruksi, dan garansi resmi.
              </p>

              <div className="mt-7 rounded-lg border border-[#e2e0d8] bg-[#faf9f6] p-5">
                <p className="text-sm font-bold text-[#121417]">
                  Masih ada pertanyaan teknis?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6e747e]">
                  Diskusikan kebutuhan ukuran, daya listrik, atau lokasi
                  pemasangan Anda langsung bersama tim kami.
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#15803d] transition-colors hover:text-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Tanya via WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Hairline Accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#e2e0d8] border-y border-[#e2e0d8]">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="text-base font-bold tracking-tight text-[#121417] sm:text-lg">
                        {item.question}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#d4d1c7] text-[#121417]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="max-w-2xl pb-6 pr-10 text-sm leading-relaxed text-[#474d56] sm:text-base">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
