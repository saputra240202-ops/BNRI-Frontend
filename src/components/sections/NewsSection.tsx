"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";

const news = [
  {
    title: "PNRI Sosialisasikan Halo BNRI, Layanan Informasi Cepat dan Akurat Lewat WhatsApp",
    day: "23", month: "Mei", year: "2025",
    src: "/images/berita-1.jpg",
  },
  {
    title: "PNRI Hadiri Rapat Konsinyasi Fasilitasi Penyusunan RUU Tentang Badan Usaha...",
    day: "20", month: "Mei", year: "2025",
    src: "/images/berita-2.jpg",
  },
  {
    title: 'PNRI Hadiri FGD "Evaluasi Kebijakan Layanan Pengumuman Berita Negara..."',
    day: "18", month: "Mei", year: "2025",
    src: "/images/berita-3.jpg",
  },
  {
    title: "PNRI Gelar Workshop Peningkatan Kompetensi SDM Layanan Publikasi Digital",
    day: "15", month: "Mei", year: "2025",
    src: "/images/berita-4.jpg",
  },
];

const DRAG_THRESHOLD  = 5;    // px movement before it's considered a drag (not a click)
const AUTO_INTERVAL   = 5000; // ms between each auto-slide

export default function NewsSection() {
  const trackRef    = useRef<HTMLDivElement>(null);
  const isDragging  = useRef(false);
  const isPaused    = useRef(false);   // true while user drags/touches
  const direction   = useRef(1);       // 1 = right, -1 = left
  const startX      = useRef(0);
  const scrollStart = useRef(0);
  const moved       = useRef(0);
  const [grabbing, setGrabbing] = useState(false);

  /* ── Apply cursor via DOM attr to avoid hydration mismatch ── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (grabbing) track.setAttribute("data-grabbing", "");
    else track.removeAttribute("data-grabbing");
  }, [grabbing]);

  /* ── Auto-scroll: shift one card every 5 s ── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const id = setInterval(() => {
      if (isPaused.current || !trackRef.current) return;
      const t = trackRef.current;
      // card width = first child's offsetWidth + gap (20px)
      const cardW = (t.firstElementChild as HTMLElement)?.offsetWidth ?? 320;
      const step  = cardW + 20;

      // if at end, jump back to start; otherwise scroll forward
      if (t.scrollLeft + t.clientWidth >= t.scrollWidth - 2) {
        t.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        t.scrollBy({ left: step * direction.current, behavior: "smooth" });
        // flip direction for next tick if we'll overshoot
        if (direction.current === -1 && t.scrollLeft - step <= 0) direction.current = 1;
      }
    }, AUTO_INTERVAL);

    return () => clearInterval(id);
  }, []);

  /* ── Mouse drag ── */
  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    isDragging.current  = true;
    isPaused.current    = true;  // pause auto-scroll
    moved.current       = 0;
    startX.current      = e.pageX - trackRef.current.offsetLeft;
    scrollStart.current = trackRef.current.scrollLeft;
    setGrabbing(true);
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current || !trackRef.current) return;
    e.preventDefault();
    const x    = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.2; // 1.2× multiplier = feels responsive
    moved.current = Math.abs(x - startX.current);
    trackRef.current.scrollLeft = scrollStart.current - walk;
  };

  const stopDrag = () => {
    isDragging.current = false;
    isPaused.current   = false;  // resume auto-scroll
    setGrabbing(false);
  };

  /* ── Touch swipe ── */
  const touchStart = useRef(0);
  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    isPaused.current    = true;  // pause auto-scroll during touch
    touchStart.current  = e.touches[0].pageX;
    scrollStart.current = trackRef.current.scrollLeft;
  };
  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const walk = (touchStart.current - e.touches[0].pageX) * 1.2;
    trackRef.current.scrollLeft = scrollStart.current + walk;
  };

  return (
    <section id="berita" className="bg-[#F5F7F8] py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        {/* ── Header ── */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-[#1F2937]">Berita Terbaru</h2>
            <span className="mt-0.5 h-1 w-8 rounded-full bg-[#F4B942]" />
          </div>
          <button className="flex items-center gap-1 text-sm font-semibold text-[#006B4F] transition hover:text-[#005B43]">
            Lihat semua berita
            <ChevronRight size={16} />
          </button>
        </div>

        {/* ── Draggable slider ── */}
        <div
          ref={trackRef}
          className="flex cursor-grab gap-5 overflow-x-auto scroll-smooth pb-2 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&[data-grabbing]]:cursor-grabbing"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={stopDrag}
        >
          {news.map((item, i) => (
            <article
              key={i}
              draggable={false}
              className="group w-[calc(100%-1rem)] flex-shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[calc(33.333%-14px)]"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="pointer-events-none object-cover transition duration-500 group-hover:scale-105"
                  draggable={false}
                />
                {/* Date badge */}
                <div className="absolute left-0 top-0 rounded-br-xl bg-[#006B4F] px-3 py-2 text-center leading-tight text-white">
                  <p className="text-lg font-extrabold leading-none">{item.day}</p>
                  <p className="text-[10px] font-semibold uppercase">{item.month}</p>
                  <p className="text-[10px]">{item.year}</p>
                </div>
              </div>

              {/* Body */}
              <div className="p-4">
                <h3 className="mb-4 line-clamp-2 text-sm font-bold leading-snug text-[#1F2937]">
                  {item.title}
                </h3>
                <button className="flex items-center gap-1.5 text-xs font-semibold text-[#006B4F] transition hover:text-[#005B43]">
                  Read More <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}