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

const categories = [
  "Organic & Natural",
  "Women's Clothing",
  "China Collection",
  "Bags & Shoes",
  "Winter Collection",
  "Jewellery",
  "Accessories",
];

export default function Navbar() {
  const [catOpen, setCatOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();


  return (
    <div className="relative  bg-white">
      <Container className='mx-auto max-w-295'>
        <div className=" flex  items-center gap-12.5 ">
          <div className="relative">
            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              className="flex items-center gap-2 bg-brand-green px-15 py-4 text-[16px] font-semibold text-white transition hover:bg-brand-green-dark rounded-t-md"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-4 w-4"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
              BROWSE CATEGORIES
            </button>

            {catOpen && (
              <div className="absolute left-0 top-full z-30 w-64 border border-gray-100 bg-white shadow-lg">
                {categories.map((c) => (
                  <Link
                    key={c}
                    href={`/category/${c.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-brand-green"
                    onClick={() => setCatOpen(false)}
                  >
                    {c}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <nav className="hidden items-center gap-10 text-[14px] font-semibold text-gray-700 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative pb-1 group ${isActive ? "text-gray-900" : "hover:text-brand-green"
                    }`}
                >
                  {link.label}

                  {isActive && (
                    <span className="absolute bottom-px left-0 h-0.5 w-full bg-brand-green" />
                  )}

                  {!isActive && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand-green transition-all duration-300 group-hover:w-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="ml-auto flex items-center p-3 text-gray-700 lg:hidden"
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="h-6 w-6"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="flex flex-col border-t border-gray-100 bg-white lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="border-b border-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-brand-green"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
