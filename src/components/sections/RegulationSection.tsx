import { Scale, ArrowRight } from "lucide-react";

const points = [
  "mencetak dan menyebarluaskan Lembaran Negara Republik Indonesia, Tambahan Lembaran Negara Republik Indonesia, Berita Negara Republik Indonesia dan Tambahan Berita Negara Republik Indonesia;",
  "mencetak dan menyebarluaskan Berita Negara Republik Indonesia dan Tambahan Berita Negara Republik Indonesia yang berfungsi sebagai tempat pengumuman sesuai dengan ketentuan peraturan perundang-undangan;",
  "mengelola administrasi penerbitan Berita Negara Republik Indonesia dan Tambahan Berita Negara Republik Indonesia yang berfungsi sebagai tempat pengumuman; dan",
  "mencetak Naskah Pidato Kenegaraan.",
];

const letters = ["a", "b", "c", "d"];

export default function RegulationSection() {
  return (
    <section id="regulasi" className="bg-[#F5F7F8] py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* ── Main card ── */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#003D2B] via-[#006B4F] via-[#00966E] to-[#00C896] p-8 text-white shadow-2xl md:p-10">

          {/* Decorative blur — right background */}
          {/* Aurora blobs */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 right-8 h-60 w-60 rounded-full bg-emerald-300/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-lime-300/10 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-10 bottom-0 h-52 w-52 rounded-full bg-cyan-500/15 blur-3xl"
          />

          <div className="relative grid gap-8 md:grid-cols-[0.9fr_1px_1.1fr] md:items-center">

            {/* ── Left ── */}
            <div>
              {/* Icon */}
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20 backdrop-blur-sm">
                <Scale size={36} className="text-[#F4B942]" />
              </div>

              {/* Badge */}
              <span className="mb-4 inline-block rounded-full bg-gradient-to-r from-amber-400/30 to-yellow-300/20 px-4 py-1.5 text-xs font-semibold text-amber-200 ring-1 ring-amber-300/30">
                PP No. 72 Th. 2012
              </span>

              {/* Title */}
              <h2 className="mb-2 text-lg font-extrabold leading-snug md:text-xl">
                Peraturan Pemerintah No. 72 Tahun 2012
              </h2>

              {/* Subtitle */}
              <p className="mb-6 text-sm leading-relaxed text-green-100/80">
                Tentang Perusahaan Umum (Perum) Percetakan Negara RI Pasal 3
              </p>

              {/* Button */}
              <button className="flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#006B4F]">
                Selengkapnya
                <ArrowRight size={16} />
              </button>
            </div>

            {/* ── Divider (desktop only) ── */}
            <div className="hidden h-full w-px bg-white/20 md:block" />

            {/* ── Right: lettered list ── */}
            <ol className="space-y-3">
              {points.map((point, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-white/90">
                  <span className="mt-0.5 shrink-0 font-bold text-emerald-300">
                    {letters[i]}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>

          </div>
        </div>
      </div>
    </section>
  );
}
