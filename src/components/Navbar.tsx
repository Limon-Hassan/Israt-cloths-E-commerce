"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "./container/Container";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "SHOP", href: "/shop" },
  { label: "NEW ARRIVAL", href: "/new-arrival" },
  { label: "BLOGS", href: "/blogs" },
  { label: "CONTACT US", href: "/contact" },
];

type SubItem = { label: string; href: string };
type SubGroup = { heading: string; items: SubItem[] };

type Category = {
  label: string;
  icon: string;
  href: string;
  subGroups?: SubGroup[];
};

const categories: Category[] = [
  {
    label: "Organic & Natural",
    icon: "/images/2-1.jpg",
    href: "/category/organic-natural",
    subGroups: [
      {
        heading: "Face Pack",
        items: [
          { label: "Face Pack", href: "/category/organic-natural/face-pack" },
        ],
      },
      {
        heading: "Hair Care",
        items: [
          { label: "Hair Oil", href: "/category/organic-natural/hair-oil" },
          { label: "Hair Pack", href: "/category/organic-natural/hair-pack" },
          { label: "Henna Powder", href: "/category/organic-natural/henna-powder" },
        ],
      },
    ],
  },
  {
    label: "Women's Clothing",
    icon: "/images/2-1.jpg",
    href: "/shop",
    subGroups: [
      {
        heading: "Salwar Kameez",
        items: [
          { label: "Exclusive Stitched", href: "/shop/exclusive-stitched" },
          { label: "Jamdani Collection", href: "/shop/jamdani" },
          { label: "Block Print", href: "/shop/block-print" },
          { label: "Pakistani Collection", href: "/shop/pakistani" },
          { label: "Budget Friendly Collection", href: "/shop/budget-friendly" },
        ],
      },
      {
        heading: "Kurti",
        items: [
          { label: "Single Kurti", href: "/shop/single-kurti" },
          { label: "Set Dress", href: "/shop/set-dress" },
          { label: "Koty Kurti", href: "/shop/koty-kurti" },
          { label: "Original Pakistani", href: "/shop/original-pakistani" },
        ],
      },
      {
        heading: "Saree",
        items: [
          { label: "Cotton", href: "/shop/cotton-saree" },
          { label: "Half Silk", href: "/shop/half-silk" },
          { label: "Tanabana Saree", href: "/shop/tanabana" },
        ],
      },
    ],
  },
  { label: "China Collection", icon: "/images/2-1.jpg", href: "/category/china-collection" },
  { label: "Bags & Shoes", icon: "/images/2-1.jpg", href: "/category/bags-shoes" },
  { label: "Winter Collection", icon: "/images/2-1.jpg", href: "/category/winter-collection" },
  { label: "Jewellery", icon: "/images/2-1.jpg", href: "/category/jewellery" },
  { label: "Accessories", icon: "/images/2-1.jpg", href: "/category/accessories" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="relative bg-white">
      <Container className="mx-auto max-w-295">
        <div className="flex items-center gap-12.5">

          <div
            className="relative"
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => { setMenuOpen(false); setHoveredCat(null); }}
          >
            <button
              type="button"
              className="flex items-center gap-2 bg-red-300 px-15 py-4 text-[16px] font-semibold text-white transition hover:bg-red-300/80 rounded-t-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
              BROWSE CATEGORIES
            </button>

            <div
              className={`absolute left-0 top-full z-50 flex shadow-xl border-2 border-red-300 bg-white
                transition-all duration-300 ease-out w-full 
                ${menuOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 translate-y-2 pointer-events-none"
                }`}
            >
              {/* Left: category list */}
              <ul className="w-full py-2">
                {categories.map((cat) => (
                  <li
                    key={cat.label}
                    onMouseEnter={() => setHoveredCat(cat.label)}
                    onMouseLeave={() => setHoveredCat(null)}
                    className="relative"
                  >
                    <Link
                      href={cat.href}
                      className={`flex items-center justify-between gap-3 px-5 py-3 text-sm border-b border-gray-50
                        transition-colors
                        ${hoveredCat === cat.label
                          ? "text-red-300 bg-gray-50"
                          : "text-gray-700 hover:text-red-300 hover:bg-gray-50"
                        }`}
                    >
                      <span className="flex items-center gap-3">
                        <img src={cat.icon} alt={cat.label} className="h-6 w-6 object-contain" />
                        {cat.label}
                      </span>
                      {cat.subGroups && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                          fill="none" stroke="currentColor" strokeWidth={2}
                          className="h-3.5 w-3.5 shrink-0">
                          <path d="M9 18l6-6-6-6" />
                        </svg>
                      )}
                    </Link>

                    {cat.subGroups && (
                      <div
                        className={`absolute left-full top-0 z-50 min-w-105 bg-white border border-red-300 shadow-xl p-6
                          transition-all duration-200 ease-out
                          ${hoveredCat === cat.label
                            ? "opacity-100 translate-x-0 pointer-events-auto"
                            : "opacity-0 -translate-x-2 pointer-events-none"
                          }`}
                      >
                        <div className="flex gap-10">
                          {cat.subGroups.map((group) => (
                            <div key={group.heading}>
                              <p className="mb-3 text-sm font-bold text-gray-900">
                                {group.heading}
                              </p>
                              <ul className="flex flex-col gap-2">
                                {group.items.map((item) => (
                                  <li key={item.label}>
                                    <Link
                                      href={item.href}
                                      className="text-sm text-gray-700 hover:text-red-300 hover:underline"
                                    >
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav className="hidden items-center gap-10 text-[14px] font-semibold text-gray-700 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative pb-1 group ${isActive ? "text-gray-900" : "hover:text-red-300"}`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-px left-0 h-0.5 w-full bg-red-300" />
                  )}
                  {!isActive && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-red-300 transition-all duration-300 group-hover:w-full" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </Container>

    </div>
  );
}