"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "/#layanan", label: "Layanan" },
  { href: "/#portofolio", label: "Portofolio" },
  { href: "/#pemesanan", label: "Pemesanan" },
  { href: "/#wilayah", label: "Wilayah" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const waUrl = buildWhatsAppUrl();

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#e2e0d8] transition-colors duration-200 ${
        isScrolled ? "bg-white/95 backdrop-blur-md" : "bg-[#f6f5f1]/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-[#121417] focus:outline-none"
          aria-label={siteConfig.name}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#121417] font-mono text-xs font-semibold tracking-wider text-white transition-colors group-hover:bg-[#c2410c]">
            DVK
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-[15px] font-extrabold tracking-tight text-[#121417]">
              Videotron Kalimantan
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6e747e]">
              LED Display Engineering
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#474d56] transition-colors hover:text-[#121417]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#15803d] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
            Hubungi WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#dcd9d0] bg-white text-[#121417] transition-colors hover:border-[#121417] lg:hidden"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-[#e2e0d8] bg-white px-4 pb-6 pt-3 lg:hidden">
          <nav className="flex flex-col divide-y divide-[#efede7]" aria-label="Navigasi mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="py-3 text-sm font-semibold text-[#121417] transition-colors hover:text-[#c2410c]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#15803d] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
            WhatsApp {siteConfig.whatsappDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
