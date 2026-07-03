"use client";

import Image from "next/image";
import Link from "next/link";
import Container from "./container/Container";
import { useRef } from "react";

const categories = [
  { name: "Organic & Natural", image: "/images/loson.jpg", href: "/category/organic-natural" },
  { name: "Women's Clothing", image: "/images/84884.jpg", href: "/shop" },
  { name: "China Collection", image: "/images/684.jpg", href: "/category/china-collection" },
  { name: "Bags & Shoes", image: "/images/548.jpg", href: "/category/bags-shoes" },
  { name: "Winter Collection", image: "/images/8589.jpg", href: "/category/winter-collection" },
  { name: "Jewellery", image: "/images/989.jpg", href: "/category/jewellery" },
  { name: "Accessories", image: "/images/2-1.jpg", href: "/category/accessories" },
];

export default function CategoriesSection() {
  const sliderRef = useRef<HTMLDivElement>(null);

  // Mouse drag scroll (desktop optional)
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.pageX - (sliderRef.current?.offsetLeft ?? 0);
    scrollLeft.current = sliderRef.current?.scrollLeft ?? 0;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - (sliderRef.current?.offsetLeft ?? 0);
    const walk = (x - startX.current) * 1.5;
    if (sliderRef.current) sliderRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const stopDrag = () => { isDragging.current = false; };

  return (
    <section className="px-4 py-12 bg-red-300/30">
      <Container className="mx-auto max-w-370">

        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Shop by Categories</h2>
          <p className="mt-2 text-sm italic text-gray-500">
            Discover your perfect pair with our curated categories
          </p>
        </div>

        {/* ── Mobile: horizontal scroll slider ── */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto scroll-smooth pb-3
            scrollbar-none [&::-webkit-scrollbar]:hidden
            cursor-grab active:cursor-grabbing
            lg:hidden"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
        >
          {categories.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="group flex shrink-0 flex-col items-center text-center"
              style={{ width: "110px" }}
            >
              <div className="relative h-27.5 w-27.5 overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="110px"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <span className="mt-2 text-xs font-medium text-gray-700 group-hover:text-red-400 leading-snug">
                {c.name}
              </span>
            </Link>
          ))}
        </div>

        {/* ── Desktop: grid (আগের মতোই) ── */}
        <div className="hidden lg:grid grid-cols-7 gap-6">
          {categories.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="160px"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <span className="mt-3 text-sm font-medium text-gray-700 group-hover:text-red-400">
                {c.name}
              </span>
            </Link>
          ))}
        </div>

      </Container>
    </section>
  );
}