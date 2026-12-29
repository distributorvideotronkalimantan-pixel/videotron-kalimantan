"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl();

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi dan pesan Videotron via WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-4 py-3 text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#166534]"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
