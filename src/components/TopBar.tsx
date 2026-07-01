import Link from "next/link";
import Container from "./container/Container";

export default function TopBar() {
  return (
    <div className="hidden border-b border-gray-200 sm:block">

      <Container className='mx-auto  max-w-295'>

        <div className="flex items-center justify-between  py-2">
          <div className="flex items-center gap-1 text-sm">
            <span className="text-lg font-bold italic text-brand-green">Is</span>
            <span className="font-semibold tracking-wide text-gray-800">
              Israt's Cloth
            </span>
            <span className="text-gray-500">— We Believe in Quality.</span>
          </div>

          <Link
            href="/login"
            className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-brand-green"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-5 w-5"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
            Login / Register
          </Link>
        </div>
      </Container>
    </div>
  );
}
