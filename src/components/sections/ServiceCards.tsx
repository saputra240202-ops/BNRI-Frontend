import { FileText, Archive, Megaphone, ShieldCheck, ChevronRight } from "lucide-react";

const services = [
  {
    title: "Pengajuan BNTBN",
    description: "Ajukan permohonan Berita Negara",
    icon: FileText,
    iconBg: "bg-[#006B4F]",
  },
  {
    title: "Pengajuan Arsip",
    description: "Ajukan permohonan Arsip",
    icon: Archive,
    iconBg: "bg-[#009970]",
  },
  {
    title: "Pengumuman Iklan",
    description: "Lihat pengumuman iklan terbaru",
    icon: Megaphone,
    iconBg: "bg-[#63B246]",
  },
  {
    title: "Verifikasi File",
    description: "Verifikasi dokumen Anda",
    icon: ShieldCheck,
    iconBg: "bg-[#F4B942]",
  },
];

export default function ServiceCards() {
  return (
    // Slight negative margin so cards gently overlap HeroSection
    <div id="layanan" className="relative z-20 -mt-6 scroll-mt-24 px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.title}
                className="flex w-full items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Icon box */}
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${s.iconBg}`}
                >
                  <Icon size={20} className="text-white" />
                </div>

                {/* Text */}
                <div className="flex-1 text-left">
                  <p className="text-sm font-bold text-[#006B4F]">{s.title}</p>
                  <p className="mt-0.5 text-xs text-gray-600">{s.description}</p>
                </div>

                {/* Arrow */}
                <ChevronRight size={18} className="shrink-0 text-[#006B4F]" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
} 