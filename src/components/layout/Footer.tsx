import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const quickLinks = {
  left:  [
    { label: "Beranda",    href: "#beranda"    },
    { label: "Pengumuman", href: "#pengumuman" },
    { label: "Layanan",    href: "#layanan"    },
  ],
  right: [
    { label: "Regulasi",   href: "#regulasi"   },
    { label: "Berita",     href: "#berita"     },
    { label: "FAQ",        href: "#faq"        },
  ],
};

const socials = [
  { icon: FaFacebookF, label: "Facebook",  href: "https://www.facebook.com/PerumPNRI"  },
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/PerumPNRI" },
  { icon: FaXTwitter,  label: "Twitter X", href: "https://x.com/PerumPNRI"             },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-gradient-to-br from-[#002B1F] via-[#005B43] via-[#007A5A] to-[#00A878] text-white"
    >
      {/* ── Shimmer top border ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent"
      />

      {/* ── Aurora glow blobs ── */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-10 h-80 w-80 rounded-full bg-teal-400/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-lime-300/8 blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

      {/* Top-to-bottom dark overlay for depth */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

      {/* Subtle dot-grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      />

      {/* ── Content (above all bg layers) ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">

        {/* ── Main grid: 3 columns ── */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* ── Col 1: Logo + Info ── */}
          <div>
            <div className="mb-5 flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0">
                <Image
                  src="/images/garuda.png"
                  alt="Logo BNRI"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-extrabold uppercase leading-tight tracking-wide">
                  Perum Percetakan
                </p>
                <p className="text-sm font-extrabold uppercase leading-tight tracking-wide">
                  Negara RI
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#F4B942]" />
                <span>Jl. Percetakan Negara No. 21, Jakarta Pusat, 10560</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="shrink-0 text-[#F4B942]" />
                <span>(021) 4221701-05</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0 text-[#F4B942]" />
                <span>bntbnjkt@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* ── Col 2: Quick links ── */}
          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-widest text-white">
              Tautan Cepat
            </h3>
            <div className="grid grid-cols-2 gap-x-6">
              {Object.entries(quickLinks).map(([side, links]) => (
                <ul key={side} className="space-y-2.5">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-sm text-white/80 transition hover:text-[#F4B942]"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* ── Col 3: Social icons ── */}
          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-widest text-white">
              Ikuti Kami
            </h3>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/90 transition duration-300 hover:bg-white hover:text-[#006B4F]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-10 border-t border-white/15 pt-6">
          <p className="text-sm text-white/60">
            © 2026 Perum Percetakan Negara RI. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}