"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const partners = [
  { name: "Kejaksaan Agung RI",           src: "/images/kejaksaan-agung.png", url: "https://www.kejaksaan.go.id"   },
  { name: "Komisi Pemberantasan Korupsi", src: "/images/kpk.png",             url: "https://www.kpk.go.id"        },
  { name: "Lembaga Penjamin Simpanan",    src: "/images/lps.png",             url: "https://www.lps.go.id"        },
  { name: "Kementerian Perindustrian RI", src: "/images/perindustrian.png",   url: "https://kemenperin.go.id"     },
  { name: "Komisi Penyiaran Indonesia",   src: "/images/kpi.png",             url: "https://www.kpi.go.id"        },
  { name: "Bank Indonesia",               src: "/images/BI.png",              url: "https://www.bi.go.id"         },
  { name: "Hukum & HAM RI",              src: "/images/hukum.png",            url: "https://kemenkum.go.id/"      },
  { name: "Ikatan Notaris Indonesia",     src: "/images/ikatan-notaris.png",  url: "https://www.ini.id"           },
  { name: "Kementerian Keuangan",         src: "/images/kemenkeu.png",        url: "https://www.kemenkeu.go.id"   },
  { name: "Mahkamah Konstitusi",          src: "/images/mk.png",              url: "https://www.mkri.id"          },
  { name: "Otoritas Jasa Keuangan",       src: "/images/ojk.png",             url: "https://www.ojk.go.id"        },
  { name: "Kementerian Perdagangan",      src: "/images/perdagangan.png",     url: "https://www.kemendag.go.id/"  },
];

// Max pixel movement still considered a "click" (not a drag)
const DRAG_THRESHOLD = 6;

export default function PartnersSection() {
  const trackRef   = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX     = useRef(0);
  const scrollLeft = useRef(0);
  const moved      = useRef(0); // track how far mouse moved
  const [grabbing, setGrabbing] = useState(false);
  const isPaused  = useRef(false);  // true while user drags
  const direction = useRef(1);      // 1 = right, -1 = left

  /* ── Auto-scroll ── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const id = setInterval(() => {
      if (isPaused.current) return;
      track.scrollLeft += direction.current * 1;
      // Reverse at ends
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
        direction.current = -1;
      } else if (track.scrollLeft <= 0) {
        direction.current = 1;
      }
    }, 20);
    return () => clearInterval(id);
  }, []);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    isDragging.current = true;
    isPaused.current   = true;   // pause auto-scroll
    moved.current      = 0;
    startX.current     = e.pageX - trackRef.current.offsetLeft;
    scrollLeft.current = trackRef.current.scrollLeft;
    setGrabbing(true);
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current || !trackRef.current) return;
    e.preventDefault();
    const x    = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.2;
    moved.current = Math.abs(x - startX.current);
    trackRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const stopDrag = () => {
    isDragging.current = false;
    isPaused.current   = false;  // resume auto-scroll
    setGrabbing(false);
  };

  // Prevent link navigation when user was dragging
  const onLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (moved.current > DRAG_THRESHOLD) e.preventDefault();
  };

  return (
    <section className="bg-[#F5F7F8] py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        {/* ── Header ── */}
        <div className="mb-8 flex items-center gap-3">
          <h2 className="text-xl font-bold text-[#1F2937]">Pihak Terkait</h2>
          <span className="mt-0.5 h-1 w-8 rounded-full bg-[#F4B942]" />
        </div>

        {/* ── Draggable track ── */}
        <div
          ref={trackRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          className={`flex gap-5 overflow-x-auto pb-2 select-none ${
            grabbing ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {partners.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onLinkClick}
              className="flex min-w-[150px] flex-shrink-0 flex-col items-center gap-3 p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-md md:min-w-[170px]"
            >
              {/* Logo */}
              <div className="relative h-16 w-full md:h-20">
                <Image
                  src={p.src}
                  alt={p.name}
                  fill
                  sizes="170px"
                  className="object-contain"
                  draggable={false}
                />
              </div>

              <p className="text-xs leading-snug text-gray-700 md:text-sm">
                {p.name}
              </p>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
