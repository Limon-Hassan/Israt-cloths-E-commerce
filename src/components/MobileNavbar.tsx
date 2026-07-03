"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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

export default function MobileNavbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [catSectionOpen, setCatSectionOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [expandedCat, setExpandedCat] = useState<string | null>(null);
    const pathname = usePathname();

    const close = () => {
        setMenuOpen(false);
        setCatSectionOpen(false);
        setExpandedCat(null);
    };

    return (
        <div className="lg:hidden">

            {/* ── Search Overlay ── */}
            <div
                className={`fixed left-0 right-0 top-0 z-50 bg-white shadow-lg px-4 py-4
          transition-all duration-300 ease-in-out
          ${searchOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`}
            >
                {/* Search input row */}
                <div className="flex items-center gap-2 overflow-hidden rounded-md border border-gray-200 bg-gray-100 px-3 py-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth={1.5}
                        className="h-4 w-4 shrink-0 text-gray-400">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                    <input
                        autoFocus={searchOpen}
                        type="text"
                        placeholder="I'm shopping for ..."
                        className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
                    />
                    {/* Close / collapse */}
                    <button
                        onClick={() => setSearchOpen(false)}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-500"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                            <path d="M18 15l-6-6-6 6" />
                        </svg>
                    </button>
                </div>

                {/* Popular searches */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-gray-500">Popular Searches:</span>
                    {["Sweater", "Jacket", "Shirt"].map((tag) => (
                        <button
                            key={tag}
                            className="rounded border border-gray-300 px-3 py-1 text-xs text-gray-700 hover:border-red-400 hover:text-red-400 transition-colors"
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </div>

            {/* Backdrop for search */}
            {searchOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/20"
                    onClick={() => setSearchOpen(false)}
                />
            )}










            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">

                <button onClick={() => setMenuOpen(true)} aria-label="Open menu" className="p-1 text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
                        <line x1="4" y1="6" x2="20" y2="6" />
                        <line x1="4" y1="12" x2="20" y2="12" />
                        <line x1="4" y1="18" x2="20" y2="18" />
                    </svg>
                </button>

                <Link href="/" onClick={close}>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-red-400">
                        <Image src="/logo.png" alt="Logo" width={46} height={46}
                            className="rounded-full object-cover" priority />
                    </div>
                </Link>

                <div className="flex items-center gap-3 text-gray-700">
                    <Link href="/cart" aria-label="Cart" className="hover:text-red-400">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
                            <path d="M3 4h2l1 12h13l2-9H6" />
                            <circle cx="9" cy="20" r="1" />
                            <circle cx="17" cy="20" r="1" />
                        </svg>
                    </Link>
                    <button aria-label="Search" className="hover:text-red-400" onClick={() => setSearchOpen(!searchOpen)}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
                            <circle cx="11" cy="11" r="7" />
                            <path d="m21 21-4.3-4.3" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* ── Backdrop ── */}
            {menuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40"
                    onClick={close}
                />
            )}

            <div
                className={`fixed left-0 top-0 z-50 h-full w-[320px] max-w-[85vw] bg-white shadow-2xl
          transition-transform duration-300 ease-in-out overflow-y-auto
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                    <Link href="/" onClick={close}>
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-red-400">
                            <Image src="/logo.png" alt="Logo" width={46} height={46}
                                className="rounded-full object-cover" />
                        </div>
                    </Link>

                    {/* Close button */}
                    <button
                        onClick={close}
                        aria-label="Close menu"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>
                </div>

                <nav className="flex flex-col">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.label}
                                href={link.href}
                                onClick={close}
                                className={`border-b border-gray-100 px-5 py-4 text-sm font-semibold tracking-wide transition-colors
                  ${isActive ? "text-red-400" : "text-gray-800 hover:text-red-400"}`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}

                    <div className="border-b border-gray-100">
                        <button
                            onClick={() => setCatSectionOpen((v) => !v)}
                            className="flex w-full items-center justify-between bg-gray-50 px-5 py-4 text-sm font-semibold tracking-wide text-gray-800"
                        >
                            BROWSE CATEGORIES
                            {catSectionOpen ? (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                                    <line x1="12" y1="5" x2="12" y2="19" />
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                            )}
                        </button>

                        <div className={`overflow-hidden transition-all duration-300 bg-gray-50
              ${catSectionOpen ? "max-h-150" : "max-h-0"}`}>
                            {categories.map((cat) => (
                                <div key={cat.label} className="border-t border-gray-100">
                                    <div className="flex items-center justify-between px-5 py-3">
                                        <Link
                                            href={cat.href}
                                            onClick={close}
                                            className="flex flex-1 items-center gap-3 text-sm text-gray-700 hover:text-red-400"
                                        >
                                            <img src={cat.icon} alt={cat.label} className="h-5 w-5 object-contain" />
                                            {cat.label}
                                        </Link>

                                        {cat.subGroups && (
                                            <button
                                                onClick={() =>
                                                    setExpandedCat((prev) => (prev === cat.label ? null : cat.label))
                                                }
                                                className="ml-2 flex h-6 w-6 items-center justify-center text-gray-500"
                                            >
                                                {expandedCat === cat.label ? (
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                        fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                    </svg>
                                                ) : (
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                        fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                                                        <line x1="12" y1="5" x2="12" y2="19" />
                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                    </svg>
                                                )}
                                            </button>
                                        )}
                                    </div>

                                    {cat.subGroups && (
                                        <div className={`overflow-hidden transition-all duration-300
                      ${expandedCat === cat.label ? "max-h-96" : "max-h-0"}`}>
                                            {cat.subGroups.map((group) => (
                                                <div key={group.heading} className="px-8 pb-2">
                                                    <p className="mb-1.5 text-xs font-bold text-gray-900">{group.heading}</p>
                                                    {group.items.map((item) => (
                                                        <Link
                                                            key={item.label}
                                                            href={item.href}
                                                            onClick={close}
                                                            className="block py-1.5 text-xs text-red-400 hover:underline"
                                                        >
                                                            {item.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    );
}