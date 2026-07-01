import Link from "next/link";
import Image from "next/image";
import Container from "./container/Container";

export default function Header() {
  return (
    <div className="border-b border-gray-200">
      <Container className='mx-auto max-w-295'>

        <div className="flex items-center gap-15 py-5">

          <Link href="/" className="flex shrink-0 items-center">
            <div className="relative flex h-17.5 w-17.5 items-center justify-center rounded-full border-2 border-red-400">
              <Image
                src="/logo.png"
                alt="Israt's Cloth"
                width={70}
                height={70}
                className="rounded-full object-cover"
                priority
              />
            </div>
          </Link>

          {/* Search bar */}
          <div className="flex flex-1 items-stretch overflow-hidden rounded-md border border-gray-300 w-207.5 h-12.5">
            <input
              type="text"
              placeholder="I'm shopping for ..."
              className="flex-1 pl-3.75 pr-35 text-sm outline-none placeholder:text-gray-400 placeholder:text-[16px] placeholder:font-medium w-full h-full"
            />
            <button
              type="button"
              className="flex items-center gap-2 bg-brand-green px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-green-dark"
            >
              <span className="hidden sm:inline">SEARCH</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 80 80"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth={2}
                className="h-6.25 w-6.25"
              >
                <path d="M74.3,72.2L58.7,56.5C69.9,44,69,24.8,56.5,13.5s-31.7-10.3-43,2.2s-10.3,31.7,2.2,43c11.6,10.5,29.3,10.5,40.9,0 l15.7,15.7L74.3,72.2z M36.1,63.5c-15.1,0-27.4-12.3-27.4-27.4C8.7,20.9,21,8.7,36.1,8.7c15.1,0,27.4,12.3,27.4,27.4 C63.5,51.2,51.2,63.5,36.1,63.5z" />
                <path d="M36.1,12.8v3c11.2,0,20.3,9.1,20.3,20.3h3C59.4,23.2,49,12.8,36.1,12.8z" />
              </svg>
            </button>
          </div>

          {/* Action icons */}
          <div className="hidden shrink-0 items-center gap-5 text-gray-700 sm:flex">
            <Link href="/cart" aria-label="Cart" className="hover:text-brand-green">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                className="h-8 w-8"
              >
                <path d="M3 4h2l1 12h13l2-9H6" />
                <circle cx="9" cy="20" r="1" />
                <circle cx="17" cy="20" r="1" />
              </svg>
            </Link>
            <Link href="/wishlist" aria-label="Wishlist" className="hover:text-brand-green">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                className="h-8 w-8"
              >
                <path d="M12 21s-7-4.5-9.5-9C.7 8.2 2.4 4.5 6 4.5c2 0 3.2 1 6 4 2.8-3 4-4 6-4 3.6 0 5.3 3.7 3.5 7.5C19 16.5 12 21 12 21Z" />
              </svg>
            </Link>
            <Link href="/compare" aria-label="Compare" className="hover:text-brand-green">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                className="h-8 w-8"
              >
                <path d="M17 1l4 4-4 4" />
                <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                <path d="M7 23l-4-4 4-4" />
                <path d="M21 13v2a4 4 0 0 1-4 4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
