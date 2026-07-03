import Image from "next/image";
import Link from "next/link";

const topCategories = [
  { label: "Organic Products", href: "/category/organic-natural" },
  { label: "Women's Clothing", href: "/shop" },
  { label: "Bags", href: "/category/bags-shoes" },
];

const quickLinks = [
  { label: "Offers", href: "/offers" },
  { label: "New arrival", href: "/new-arrival" },
  { label: "Clearance sale", href: "/clearance-sale" },
];

const support = [
  { label: "Contact us", href: "/contact" },
  { label: "Refund & Return policy", href: "/refund-policy" },
  { label: "Shipping & Delivery policy", href: "/shipping-policy" },
  { label: "Terms & Condition", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer>
      {/* Promo banner */}
      <div className="relative overflow-hidden bg-linear-to-r from-pink-50 via-red-100 to-red-50 py-10">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-4">
          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">New Design</p>
            <p className="mt-1 max-w-xs text-sm text-gray-700">
              All Women&apos;s Clothing &amp; Accessories
            </p>
          </div>
          <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-lg sm:h-48 sm:w-48">
            <Image src="/logo.png" alt="New design" fill className="object-cover" />
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-gray-50 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-red-400 bg-white shadow-md">
              <Image src="/logo.png" alt="Art's of Piya" width={100} height={100} priority className="rounded-full w-full h-full" />
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-gray-700">
              Hotline: 09644-506070
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm text-gray-700">
              Email: artsofpiya18@gmail.com
            </p>

            <h4 className="mt-5 text-sm font-semibold text-gray-900">Our Outlets</h4>
            <ul className="mt-2 space-y-2 text-sm text-gray-600">
              <li>
                <span className="font-medium">Chattogram Outlet:</span> Shop No:11, Level-2, Bali Arcade,
                Chawkbazar, Chattogram.
              </li>
              <li>
                <span className="font-medium">Dhaka Outlet:</span> Shop No: 202, Genetic Plaza, Dhanmondi 27,
                Dhaka-1215.
              </li>
              <li>
                <span className="font-medium">Rajshahi Outlet:</span> Rani Bazar, New Market Road, Rajshahi.
              </li>
              <li>
                <span className="font-medium">Rangpur Outlet:</span> House 71, Kamal Kachna, G L Roy Road,
                Rangpur.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Top categories</h4>
            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              {topCategories.map((c) => (
                <li key={c.label}>
                  <Link href={c.href} className="hover:text-brand-green">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Quick Links</h4>
            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              {quickLinks.map((c) => (
                <li key={c.label}>
                  <Link href={c.href} className="flex items-center gap-1 hover:text-brand-green">
                    <span>→</span> {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Support</h4>
            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              {support.map((c) => (
                <li key={c.label}>
                  <Link href={c.href} className="flex items-center gap-1 hover:text-brand-green">
                    <span>→</span> {c.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-4 text-gray-600">
              <Link href="https://facebook.com" aria-label="Facebook" className="hover:text-brand-green">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
                </svg>
              </Link>
              <Link href="https://instagram.com" aria-label="Instagram" className="hover:text-brand-green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </Link>
              <Link href="https://youtube.com" aria-label="YouTube" className="hover:text-brand-green">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M23 12s0-3.4-.4-5a3 3 0 0 0-2.1-2.1C18.9 4.5 12 4.5 12 4.5s-6.9 0-8.5.4A3 3 0 0 0 1.4 7C1 8.6 1 12 1 12s0 3.4.4 5a3 3 0 0 0 2.1 2.1c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4A3 3 0 0 0 22.6 17c.4-1.6.4-5 .4-5ZM9.7 15.5v-7l6 3.5Z" />
                </svg>
              </Link>
              <Link href="https://tiktok.com" aria-label="TikTok" className="hover:text-brand-green">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M16.5 3c.4 2 1.9 3.6 4 3.9v3a7 7 0 0 1-4-1.3v6.6a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.1a2.5 2.5 0 1 0 1.7 2.4V3h3Z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-gray-200 px-4 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Art&apos;s of Piya. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
