import { WORKFLOW_STEPS } from "@/lib/kalimantan-data";

export function WorkflowSection() {
  return (
    <section className="border-b border-[#e2e0d8] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-b border-[#e2e0d8] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#c2410c]">
              Alur Kerja
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#121417] sm:text-4xl">
              Lima Tahap dari Konsultasi hingga Siap Nyala
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#474d56] lg:col-span-5">
            Proses terstruktur agar pengadaan, jadwal pengiriman, dan instalasi
            di lokasi Anda berjalan rapi serta tepat waktu.
          </p>
        </div>

        <ol className="mt-10 grid divide-y divide-[#e2e0d8] border-b border-[#e2e0d8] md:grid-cols-5 md:divide-x md:divide-y-0">
          {WORKFLOW_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col py-6 md:px-5 md:first:pl-0 md:last:pr-0 md:py-4"
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#c2410c]">
                Tahap {item.step}
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-[#121417]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#474d56]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
