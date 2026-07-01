"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TopBar from "@/src/components/TopBar";
import Header from "@/src/components/Header";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import ProductCard, { Product } from "@/src/components/ProductCard";

const tabs = ["Organic & Herbal", "Hair Care", "Bath & Body"];

const products: Product[] = [
  { id: "henna-cone", name: "Organic Henna Cone", image: "/images/products/henna-cone.jpg", price: 120, oldPrice: 150, badge: { text: "SOLD OUT", color: "gray" }, discount: "EID 2026 -20%" },
  { id: "wooden-brush", name: "Wooden Hair Brush", image: "/images/products/wooden-brush.jpg", price: 390, sizes: ["Oval", "Paddle"], badge: { text: "SOLD OUT", color: "gray" } },
  { id: "desi-ghee", name: "Pure Desi Ghee", image: "/images/products/desi-ghee.jpg", price: 350, sizes: ["1 Kg", "200 g", "500 g"], badge: { text: "100% NATURAL", color: "green" } },
  { id: "lip-balm", name: "Lip Balm", image: "/images/products/lip-balm.jpg", price: 150 },
  { id: "hair-tonic", name: "Hair Growth Tonic", image: "/images/products/hair-tonic.jpg", price: 350, badge: { text: "POPULAR", color: "red" } },
  { id: "rice-soap-p", name: "Rice Milk Soap", image: "/images/products/rice-soap-p.jpg", price: 430, badge: { text: "POPULAR", color: "red" } },
  { id: "hair-pack", name: "Organic Hair Pack", image: "/images/products/hair-pack.jpg", price: 250 },
  { id: "rose-powder-p", name: "Rose Powder", image: "/images/products/rose-powder-p.jpg", price: 150, badge: { text: "SOLD OUT", color: "gray" } },
  { id: "henna-powder-p", name: "Henna Powder", image: "/images/products/henna-powder-p.jpg", price: 150 },
  { id: "face-pack", name: "Secret Face Pack", image: "/images/products/face-pack.jpg", price: 200 },
];

export default function OrganicPage() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <main>
      <TopBar />
      <Header />
      <Navbar />

      {/* Top promo strip */}
      <div className="bg-brand-green py-2 text-center text-sm font-medium text-white">
        UP TO 50% OFF THE ENTIRE STORE! —{" "}
        <span className="font-bold underline">MADE WITH LOVE by ART&apos;S OF PIYA</span>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-gray-100 pb-4 sm:flex-row sm:items-center">
          <h1 className="text-2xl font-bold text-gray-900">Organic &amp; Herbal Goods</h1>
          <div className="flex flex-wrap gap-2">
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

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-[260px_repeat(5,minmax(0,1fr))]">
          <Link
            href="/category/organic-natural"
            className="relative col-span-2 row-span-2 hidden overflow-hidden rounded-lg bg-lime-50 lg:row-span-2 lg:flex"
          >
            <Image src="/images/banners/organic-banner.jpg" alt="Organic Product" fill className="object-cover opacity-80" />
            <div className="relative z-10 p-6">
              <h2 className="text-3xl font-bold text-emerald-700">Organic Product</h2>
            </div>
          </Link>

          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
