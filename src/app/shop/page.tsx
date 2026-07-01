"use client";

import { useState } from "react";
import Image from "next/image";
import TopBar from "@/src/components/TopBar";
import Header from "@/src/components/Header";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import ProductCard, { Product } from "@/src/components/ProductCard";

const tabs = ["Salwar Kameez", "Kurti", "Saree", "Jewellery", "Accessories"];

const products: Product[] = [
  { id: "skirt-set", name: "2Pcs Skirt Set", image: "/images/products/skirt-set.jpg", price: 2450, sizes: ["36", "38", "40"], badge: { text: "PRE ORDER", color: "red" } },
  { id: "jamdani", name: "Jamdani Exclusive Unstitche...", image: "/images/products/jamdani.jpg", price: 2500, oldPrice: 2750, sizes: ["36", "38", "40"], badge: { text: "PRE ORDER", color: "red" }, discount: "-9%" },
  { id: "anindita", name: "Anindita", image: "/images/products/anindita.jpg", price: 2850, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" } },
  { id: "bonolotaa", name: "Bonolotaa Anarkali", image: "/images/products/bonolotaa.jpg", price: 3050, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" } },
  { id: "bilashi", name: "Bilashi", image: "/images/products/bilashi.jpg", price: 2850, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" } },
  { id: "joyotri", name: "Joyotri", image: "/images/products/joyotri.jpg", price: 2750, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" } },
  { id: "mohuaa", name: "Mohuaa- 2Pcs Skirt Set", image: "/images/products/mohuaa.jpg", price: 2450, sizes: ["36", "38", "40"], badge: { text: "SKIRT SET", color: "green" } },
  { id: "kolka", name: "Kolka", image: "/images/products/kolka.jpg", price: 2650, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" } },
  { id: "janvi", name: "Janvi", image: "/images/products/janvi.jpg", price: 1500, oldPrice: 2150, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" }, discount: "SALE" },
  { id: "blockprint", name: "Block Print (Unstitched)", image: "/images/products/blockprint.jpg", price: 1090, oldPrice: 1250, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" }, discount: "-13%" },
];

export default function ShopPage() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <main>
      <TopBar />
      <Header />
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-gray-100 pb-4 sm:flex-row sm:items-center">
          <h1 className="text-2xl font-bold text-gray-900">Women&apos;s Clothing</h1>
          <div className="flex flex-wrap gap-2 sm:gap-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded border px-4 py-1.5 text-sm font-medium transition ${
                  activeTab === tab
                    ? "border-brand-green text-brand-green"
                    : "border-transparent text-gray-600 hover:text-brand-green"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-[280px_repeat(5,minmax(0,1fr))]">
          {/* New release banner */}
          <div className="relative col-span-2 row-span-2 hidden overflow-hidden rounded-lg bg-sky-50 lg:row-span-2 lg:flex lg:flex-col">
            <div className="relative flex-1">
              <Image src="/images/banners/new-release.jpg" alt="New Release Fashion" fill className="object-cover" />
            </div>
            <div className="absolute left-4 top-6 max-w-[180px]">
              <p className="text-2xl font-extrabold uppercase leading-tight text-red-600">
                New Release Fashion
              </p>
            </div>
          </div>

          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
