"use client";

import Image from "next/image";
import { useEffect, useState, useCallback, useRef } from "react";

const slides = [
  {
    id: 1,
    desktop: "/hero_image1.png",
    mobile: "/Mobile/Mobile-1.jpeg",
  },
  {
    id: 2,
    desktop: "/hero_image2.png",
    mobile: "/Mobile/Mobile-2.jpeg",
  },
  {
    id: 3,
    desktop: "/hero_image3.png",
    mobile: "/Mobile/Mobile-Slide-3.jpg",
  },
];

const AUTO_PLAY_MS = 4000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goTo(current + 1);
      } else {
        goTo(current - 1);
      }
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Mobile height আলাদা, Desktop height আলাদা */}
      <div className="relative h-105 sm:h-125 md:h-140 lg:h-155 xl:h-170">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            aria-hidden={index !== current}
          >
            {/* Mobile image — lg এর নিচে */}
            <Image
              src={slide.mobile}
              alt={`Slide ${slide.id}`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover lg:hidden"
            />

            {/* Desktop image — lg এবং উপরে */}
            <Image
              src={slide.desktop}
              alt={`Slide ${slide.id}`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover hidden lg:block"
            />
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${index === current
                ? "w-8 bg-red-300"
                : "w-2.5 bg-white/70 hover:bg-white"
              }`}
          />
        ))}
      </div>

      {/* Prev/Next — desktop only */}
      <button
        onClick={() => goTo(current - 1)}
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white hover:bg-black/50 hidden lg:flex"
        aria-label="Previous"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        onClick={() => goTo(current + 1)}
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white hover:bg-black/50 hidden lg:flex"
        aria-label="Next"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </section>
  );
}