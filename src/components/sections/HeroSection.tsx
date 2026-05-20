"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";

const officials = [
  {
    name: "Dr. Andi Taletting Langi, S.IP., M.Si., M.Phil.",
    title: "Direktur Badan Usaha",
    src: "/images/Andi-T.png",
  },
  {
    name: "Supratman Andi Agtas, S.H., M.H.",
    title: "Menteri Hukum dan HAM RI",
    src: "/images/Supratman_Andi_Agtas.jpg",
  },
  {
    name: "Dr. Widodo, S.H., M.H.",
    title: "Direktur Jenderal AHU",
    src: "/images/Dirjen-AHU-Baru.png",
  },
  {
    name: "Dulyono, S.H., M.H.",
    title: "Direktur Tata Negara",
    src: "/images/Dulyono.png",
  },
  {
    name: "B. Sigit Yanuar Gunarto",
    title: "Direktur Utama Perum PNRI",
    src: "/images/Sigit.png",
  },
];

const SLIDE_INTERVAL = 5000;

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // swipe / drag state
  const dragStartX = useRef<number | null>(null);
  const isDragging = useRef(false);
  const SWIPE_THRESHOLD = 40; // px minimum untuk trigger slide

  const prev = useCallback(() =>
    setCurrent((c) => (c - 1 + officials.length) % officials.length), []);
  const next = useCallback(() =>
    setCurrent((c) => (c + 1) % officials.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, SLIDE_INTERVAL);
    return () => clearInterval(id);
  }, [paused, next]);

  // ── Pointer handlers (mouse + touch sekaligus) ──
  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    isDragging.current = false;
    setPaused(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    if (Math.abs(e.clientX - dragStartX.current) > 5) isDragging.current = true;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) >= SWIPE_THRESHOLD) {
      delta < 0 ? next() : prev();
    }
    dragStartX.current = null;
    isDragging.current = false;
    setPaused(false);
  };

  const onPointerCancel = () => {
    dragStartX.current = null;
    isDragging.current = false;
    setPaused(false);
  };

  return (
    <section id="beranda" className="relative overflow-hidden bg-gradient-to-br from-[#005B43] via-[#007A5A] to-[#009970] text-white">

      {/* ── Decorative blobs ── */}
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-white/5 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-[380px] w-[380px] rounded-full bg-[#F4B942]/10 blur-3xl" />
      {/* Dot-grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />

      {/* ── Building silhouette – full width ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Image
          src="/images/PNRI1.jpg"
          alt=""
          fill
          sizes="200vw"
          className="object-cover object-[center_40%] opacity-[0.30] mix-blend-overlay"
          priority={false}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-0 px-4 md:grid-cols-2 md:px-6 lg:min-h-[440px]">

        {/* ── LEFT: Heading ── */}
        <div className="flex flex-col justify-center pb-4 pt-10 md:py-16 lg:py-20">
          <div className="mb-5 h-1 w-10 rounded-full bg-[#F4B942]" />

          <h1 className="mb-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            Sumber Resmi Pengumuman
            <br />
            Berita Negara
            <br />
            Republik Indonesia
          </h1>

          <p className="max-w-md text-sm leading-7 text-green-100 md:text-base">
            Menyediakan layanan pengumuman resmi dan terpercaya untuk Notaris
            dan masyarakat.
          </p>
        </div>

        {/* ── RIGHT: Photo slider ── */}
        <div
          className="relative flex items-center justify-center"
          style={{ height: "clamp(240px, 40vw, 400px)" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
        >
          {/* Glow behind photo */}
          <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-white/10 blur-2xl" />

          {/* Slides */}
          <div
            className="relative ml-auto h-full w-full"
            style={{ maxWidth: "clamp(160px, 30vw, 280px)" }}
          >
            {officials.map((o, i) => (
              <div
                key={i}
                className={`absolute inset-5 flex flex-col items-center justify-end transition-opacity duration-700 ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
              >
                {/* Photo – object-contain so figure is never cropped */}
                {/* Bottom padding to prevent badge overlap */}
                <div className="relative w-full drop-shadow-2xl" style={{ height: "calc(100% - 52px)" }}>
                  <Image
                    src={o.src}
                    alt={o.name}
                    fill
                    draggable={false}
                    sizes="(max-width: 480px) 50vw, (max-width: 768px) 40vw, 280px"
                    className="object-contain object-bottom pointer-events-none"
                    priority={i === 0}
                  />
                </div>

                {/* Name badge – sits at bottom of photo area */}
                <div className="w-full z-20 px-3 py-2 text-center">
                  <p className="text-xs font-bold leading-tight text-white line-clamp-2 sm:text-sm">{o.name}</p>
                  <p className="mt-0.5 text-[10px] text-green-200 sm:text-xs">{o.title}</p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}