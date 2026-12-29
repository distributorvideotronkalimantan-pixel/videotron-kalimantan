import Image from "next/image";
import { ADVANTAGES } from "@/lib/kalimantan-data";

export function AdvantagesSection() {
  return (
    <section className="border-b border-[#e2e0d8] bg-[#f6f5f1] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#c2410c]">
                Standar Pengerjaan
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#121417] sm:text-4xl">
                Dirancang untuk Iklim &amp; Kebutuhan Proyek Kalimantan
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#474d56]">
                Panas terik, hujan deras, hingga udara pesisir menuntut standar
                struktur dan komponen yang berbeda. Kami menangani seluruh tahap
                secara terukur agar layar beroperasi stabil jangka panjang.
              </p>

              <figure className="mt-8 rounded-lg border border-[#dcd9d0] bg-white p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#121417]">
                  <Image
                    src="/images/gallery-installation.jpg"
                    alt="Teknisi merakit dan mengkalibrasi panel modul LED Videotron pada rangka baja"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-1 pb-1 pt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6e747e]">
                  Perakitan Kabinet &amp; Kalibrasi Aging Test 72 Jam
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Right Clean Hairline List */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-[#d8d5cc] border-y border-[#d8d5cc]">
              {ADVANTAGES.map((item) => (
                <li key={item.title} className="py-6 sm:py-7">
                  <h3 className="text-xl font-bold tracking-tight text-[#121417]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#474d56] sm:text-base">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
