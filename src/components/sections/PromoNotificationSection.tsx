"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const banners = [
  {
    title: "Informasi Layanan BNRI",
    subtitle:
      "Pantau pengumuman, promo layanan, dan informasi penting terbaru.",
    image: "/images/slider-1.png",
  },
  {
    title: "",
    subtitle: "",
    image: "/images/slider-2.png",
  },
  {
    title: "",
    subtitle: "",
    image: "/images/slider-3.png",
  },
];

export default function PromoNotificationSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(goToNext, 5000);
    return () => clearInterval(interval);
  }, [goToNext]);

  return (
    <section className="bg-[#F5F7F8] py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        {/* ── Banner Slider ── */}
        <div className="relative h-[320px] overflow-hidden rounded-2xl bg-[#006B4F] shadow-md md:h-[460px]">
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === activeIndex ? "opacity-100" : "opacity-0"
                }`}
              aria-hidden={index !== activeIndex}
            >
              {/* Background Image */}
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                className="object-cover"
                priority={index === 0}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

              {/* Text Content */}
              <div className="relative z-10 flex h-full max-w-xl flex-col justify-center p-8 md:p-12">
                {/* Badge */}
                <h2 className="text-2xl font-bold leading-snug text-white md:text-4xl">
                  {banner.title}
                </h2>

                <p className="mt-3 text-white/85">
                  {banner.subtitle}
                </p>
              </div>
            </div>
          ))}

          {/* ── Dot Indicators ── */}
          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${index === activeIndex ? "bg-[#F4B942]" : "bg-white/50"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
