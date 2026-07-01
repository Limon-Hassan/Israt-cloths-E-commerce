import Image from "next/image";
import Link from "next/link";

export type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  sizes?: string[];
  badge?: { text: string; color: "red" | "gray" | "green" };
  discount?: string;
};

const badgeColor: Record<string, string> = {
  red: "bg-red-600",
  gray: "bg-gray-500",
  green: "bg-emerald-600",
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
        {product.badge && (
          <span
            className={`absolute left-2 top-2 z-10 rounded px-2 py-1 text-[10px] font-bold uppercase text-white ${
              badgeColor[product.badge.color]
            }`}
          >
            {product.badge.text}
          </span>
        )}
        {product.discount && (
          <span className="absolute left-2 top-9 z-10 rounded bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white">
            {product.discount}
          </span>
        )}
        <button
          aria-label="Add to wishlist"
          className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow hover:text-brand-pink"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
            <path d="M12 21s-7-4.5-9.5-9C.7 8.2 2.4 4.5 6 4.5c2 0 3.2 1 6 4 2.8-3 4-4 6-4 3.6 0 5.3 3.7 3.5 7.5C19 16.5 12 21 12 21Z" />
          </svg>
        </button>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 45vw, 230px"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <Link href={`/product/${product.id}`} className="mt-3 text-sm font-medium text-gray-800 hover:text-brand-green">
        {product.name}
      </Link>

      <div className="mt-1 flex items-center gap-2 text-sm">
        {product.oldPrice && (
          <span className="text-gray-400 line-through">{product.oldPrice.toLocaleString()}৳</span>
        )}
        <span className="font-semibold text-gray-900">{product.price.toLocaleString()}৳</span>
      </div>

      {product.sizes && (
        <div className="mt-2 flex gap-1.5">
          {product.sizes.map((s) => (
            <span
              key={s}
              className="rounded border border-gray-300 px-2 py-0.5 text-[11px] text-gray-600"
            >
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
