"use client";

import { useState } from "react";
import { Search, User, Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Beranda",    href: "#beranda"    },
  { label: "Pengumuman", href: "#pengumuman" },
  { label: "Layanan",    href: "#layanan"    },
  { label: "Regulasi",   href: "#regulasi"   },
  { label: "Berita",     href: "#berita"     },
  { label: "FAQ",        href: "#faq"        },
  { label: "Kontak",     href: "#footer"     },
];

export default function Navbar() {
  const [active, setActive] = useState("Beranda");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-md">
      {/* Main bar */}
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 md:px-6">

        {/* Brand */}
        <a href="#beranda" className="flex shrink-0 items-center gap-3">
          <Image
            src="/images/garuda.png"
            alt="Logo Berita Negara Republik Indonesia"
            width={52}
            height={52}
            className="object-contain"
            priority
          />
          <div className="leading-[1.3]">
            <p className="text-[11px] font-black uppercase tracking-widest text-[#1F2937]">
              BERITA NEGARA
            </p>
            <p className="text-[11px] font-black uppercase tracking-widest text-[#1F2937]">
              REPUBLIK INDONESIA
            </p>
            <p className="text-[9px] tracking-wide text-gray-400">
              Perum Percetakan Negara RI
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 md:flex">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setActive(label)}
              className={`relative rounded-md px-3 py-2 text-[13px] font-medium transition-colors ${
                active === label
                  ? "text-[#006B4F]"
                  : "text-gray-600 hover:text-[#006B4F]"
              }`}
            >
              {label}
              {active === label && (
                <span className="absolute bottom-0.5 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-[#F4B942]" />
              )}
            </a>
          ))}
        </nav>

        {/* Right – desktop */}
        <div className="flex items-center gap-2">
          <button
            aria-label="Cari"
            className="hidden rounded-full p-2 text-gray-500 transition hover:bg-[#E6F4EF] hover:text-[#006B4F] md:inline-flex"
          >
            <Search size={20} />
          </button>

          <button className="hidden items-center gap-2 rounded-full bg-[#006B4F] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#005B43] md:flex">
            <User size={15} />
            Login
          </button>

          {/* Hamburger – mobile only */}
          <button
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-md p-2 text-gray-600 transition hover:bg-[#E6F4EF] md:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 md:hidden ${
          mobileOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-4 py-3">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => {
                setActive(label);
                setMobileOpen(false);
              }}
              className={`flex items-center gap-2 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                active === label
                  ? "bg-[#E6F4EF] text-[#006B4F]"
                  : "text-gray-700 hover:bg-gray-50 hover:text-[#006B4F]"
              }`}
            >
              {active === label && (
                <span className="h-4 w-1 rounded-full bg-[#F4B942]" />
              )}
              {label}
            </a>
          ))}
        </nav>

        {/* Login – mobile */}
        <div className="border-t border-gray-100 px-4 py-4">
          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-[#006B4F] py-3 text-sm font-semibold text-white transition hover:bg-[#005B43]">
            <User size={16} />
            Login
          </button>
        </div>
      </div>
    </header>
  );
}