"use client";

import React, { useEffect, useRef, useState } from 'react'
import Container from './container/Container'
import ProductGrid from './products/ProductGrid.1';

const tabs = ["Organic & Herbal", "Hair Care", "Bath & Body"];

const Organic_categories = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [desktopIndicator, setDesktopIndicator] = useState({ left: 0, width: 0 });
    const [mobileIndicator, setMobileIndicator] = useState({ left: 0, width: 0 });

    const desktopTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const mobileTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    useEffect(() => {
        const dEl = desktopTabRefs.current[activeTab];
        if (dEl) setDesktopIndicator({ left: dEl.offsetLeft, width: dEl.offsetWidth });

        const mEl = mobileTabRefs.current[activeTab];
        if (mEl) setMobileIndicator({ left: mEl.offsetLeft, width: mEl.offsetWidth });
    }, [activeTab]);



    return (
        <div className='py-12 bg-white'>
            <div className="bg-red-300 text-center py-4 text-white font-bold text-sm px-4">
                UP TO 50% OFF THE ENTIRE STORE! – MADE WITH LOVE by Israt's Cloth
            </div>

            <Container className="mx-auto max-w-[1580px]">

                {/* ── Desktop ── */}
                <div className='hidden lg:flex items-center justify-between mb-6'>
                    <h1 className="text-[30px] font-medium text-gray-900">Organic & Herbal Goods</h1>

                    <div className='relative flex items-center border-2 border-gray-200 rounded-md'>
                        <span
                            className="absolute top-0 bottom-0 rounded border-3 border-red-300 transition-all duration-300 ease-in-out pointer-events-none"
                            style={{ left: `${desktopIndicator.left}px`, width: `${desktopIndicator.width}px` }}
                        />
                        {tabs.map((tab, i) => (
                            <button
                                key={tab}
                                ref={(el) => { desktopTabRefs.current[i] = el; }}
                                onClick={() => setActiveTab(i)}
                                className={`relative z-10 px-5 py-2.5 text-[16px] font-medium transition-colors duration-300 whitespace-nowrap cursor-pointer
                                    ${activeTab === i ? "text-red-400" : "text-gray-700 hover:text-red-400"}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="hidden lg:flex gap-6">
                    <img className='w-95.5 h-190 object-cover rounded-md shrink-0' src="/images/IMFG.jpg" alt="banner" />
                    <div className="flex-1">
                        <ProductGrid />
                    </div>
                </div>

                {/* ── Mobile ── */}
                <div className='lg:hidden'>
                    <h1 className="text-[24px] text-center font-medium text-gray-900 mb-4">Organic & Herbal Goods</h1>

                    <img
                        src="/images/benner.jpeg"
                        alt="banner"
                        className="w-full aspect-3/4 object-cover rounded-lg mb-4"
                    />

                    <div className='mb-5 relative flex items-center border-2 border-gray-200 rounded-md overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden'>
                        <span
                            className="absolute top-0 bottom-0 rounded border-3 border-red-300 transition-all duration-300 ease-in-out pointer-events-none"
                            style={{ left: `${mobileIndicator.left}px`, width: `${mobileIndicator.width}px` }}
                        />
                        {tabs.map((tab, i) => (
                            <button
                                key={tab}
                                ref={(el) => { mobileTabRefs.current[i] = el; }}
                                onClick={() => setActiveTab(i)}
                                className={`relative z-10 px-4 py-2.5 text-[14px] font-medium transition-colors duration-300 whitespace-nowrap cursor-pointer
                                                  ${activeTab === i ? "text-red-400" : "text-gray-700 hover:text-red-400"}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="px-2">
                        <ProductGrid />
                    </div>
                </div>

            </Container>
        </div>
    );
}

export default Organic_categories;