"use client";

import Image from "next/image";
import { useState } from "react";
import { TbCurrencyTaka } from "react-icons/tb";


type Product = {
    id: string;
    name: string;
    image: string;
    price: number;
    oldPrice?: number;
    sizes?: string[];
    badge?: string;
    badgeColor?: string;
    badge2?: string;
};

const products: Product[] = [
    { id: "1", name: "Original Pakistani Gulzee M...", image: "/images/84884.jpg", price: 3550, badge: "ORIGINAL PAKISTANI", oldPrice: 2050, badgeColor: "bg-red-500" },
    { id: "2", name: "Original Pakistani Qalamkar...", image: "/images/84884.jpg", price: 4750, badge: "ORIGINAL QALAMKAR", badgeColor: "bg-red-500" },
    { id: "3", name: "Original Pakistani Gulzee M...", oldPrice: 2050, image: "/images/84884.jpg", price: 3550, badge: "ORIGINAL PAKISTANI", badgeColor: "bg-red-500" },
    { id: "4", name: "Original Pakistani Qalamkar...", image: "/images/84884.jpg", price: 4750, badge: "ORIGINAL QALAMKAR", badgeColor: "bg-red-500" },
    { id: "5", name: "Original Pakistani Qalamkar...", image: "/images/84884.jpg", price: 4750, badge: "ORIGINAL QALAMKAR", badgeColor: "bg-red-500" },
    { id: "6", name: "Original Pakistani Gulzee M...", image: "/images/84884.jpg", price: 3550, badge: "ORIGINAL PAKISTANI", oldPrice: 2050, badgeColor: "bg-red-500" },
    { id: "7", name: "Original Pakistani Qalamkar...", image: "/images/84884.jpg", price: 4750, badge: "ORIGINAL QALAMKAR", badgeColor: "bg-red-500" },
    { id: "8", name: "Original Pakistani Qalamkar...", oldPrice: 2050, image: "/images/84884.jpg", price: 4750, badge: "ORIGINAL QALAMKAR", badgeColor: "bg-red-500" },
    { id: "9", name: "Torunima 2pcs", image: "/images/84884.jpg", price: 1740, oldPrice: 2050, sizes: ["36", "38", "40"], badge: "2 PIECE", badgeColor: "bg-brand-green", badge2: "SALE" },
    { id: "10", name: "Original Pakistani Qalamkar...", image: "/images/84884.jpg", price: 4750, badge: "ORIGINAL QALAMKAR", badgeColor: "bg-red-500" },
];

function ProductCard({ product }: { product: Product }) {
    const [wished, setWished] = useState(false);

    return (
        <div className="group relative flex flex-col ">
            <div className="relative aspect-3/4 w-full overflow-hidden bg-gray-100 rounded-sm">

                {product.badge && (
                    <div className="absolute left-0 top-3 z-10 flex flex-col gap-1">
                        <span className={`${product.badgeColor} px-2.5 py-1 text-[10px] font-bold uppercase text-white rounded-r-full`}>
                            {product.badge}
                        </span>
                        {product.badge2 && (
                            <span className="bg-brand-green px-2.5 py-1 text-[10px] font-bold uppercase text-white rounded-r-full">
                                {product.badge2}
                            </span>
                        )}
                    </div>
                )}

                <button
                    onClick={() => setWished((v) => !v)}
                    aria-label="Add to wishlist"
                    className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow
            opacity-0 -translate-y-1 transition-all duration-300
            group-hover:opacity-100 group-hover:translate-y-0 cursor-pointer"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill={wished ? "#ffa2a2" : "none"}
                        stroke={wished ? "#ffa2a2" : "#ffa2a2"}
                        strokeWidth={1.8}
                        className="h-5 w-5"
                    >
                        <path d="M12 21s-7-4.5-9.5-9C.7 8.2 2.4 4.5 6 4.5c2 0 3.2 1 6 4 2.8-3 4-4 6-4 3.6 0 5.3 3.7 3.5 7.5C19 16.5 12 21 12 21Z" />
                    </svg>
                </button>

                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div
                    className="absolute bottom-0 left-0 right-0 z-10 flex items-center translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                >
                    <button
                        className="flex flex-1 items-center justify-center gap-2 bg-red-300 py-2.5 text-[14px] font-semibold text-white
              hover:bg-red-400 transition-colors cursor-pointer"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                            <path d="M3 4h2l1 12h13l2-9H6" />
                            <circle cx="9" cy="20" r="1" />
                            <circle cx="17" cy="20" r="1" />
                        </svg>
                        Add to Cart
                    </button>

                    {/* Quick view */}
                    <button
                        className="flex items-center justify-center bg-gray-800 px-3.5 py-2.5 text-white
              hover:bg-gray-900 transition-colors border-l border-gray-700"
                        aria-label="Quick view"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="mt-3 flex flex-col gap-1">
                <p className="truncate text-sm font-medium text-gray-800 hover:text-brand-green cursor-pointer">
                    {product.name}
                </p>

                <div className="flex items-center gap-2">
                    {product.oldPrice && (
                        <span className="text-[14px] text-gray-400 line-through font-semibold flex items-center">
                            {product.oldPrice.toLocaleString()}<TbCurrencyTaka size={20} />

                        </span>
                    )}
                    <span className="text-[16px] font-medium text-gray-900 flex items-center">
                        {product.price.toLocaleString()}<TbCurrencyTaka size={20} />

                    </span>
                </div>

                {product.sizes && (
                    <div className="flex gap-1.5 flex-wrap">
                        {product.sizes.map((s) => (
                            <span key={s} className="rounded border border-gray-300 px-2 py-0.5 text-[11px] text-gray-600">
                                {s}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function ProductGrid() {
    return (


        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ">
            {products.map((p) => (
                <div key={p.id} className="lg:w-55 md:w-full xl:w-55 2xl:w-55 sm:w-full shrink-0">
                    <ProductCard product={p} />
                </div>
            ))}
        </div>

    );
}