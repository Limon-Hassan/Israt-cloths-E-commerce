import Image from "next/image";
import Link from "next/link";
import Container from "./container/Container";

type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  rating: number;
};

const topRated: Product[] = [
  { id: "jamdani", name: "Unstitched Exclusive Jamdani", image: "/images/684.jpg", price: 2500, oldPrice: 2750, rating: 5 },
  { id: "shreya", name: "Shreya", image: "/images/684.jpg", price: 2250, oldPrice: 2650, rating: 5 },
  { id: "megha", name: "Megha", image: "/images/684.jpg", price: 2250, oldPrice: 2650, rating: 5 },
];

const bestSelling: Product[] = [
  { id: "hair-oil", name: "Organic Hair Oil", image: "/images/684.jpg", price: 380, rating: 3.5 },
  { id: "hair-pack", name: "Organic Hair Pack", image: "/images/684.jpg", price: 250, rating: 2 },
  { id: "hair-tonic", name: "Hair Growth Tonic", image: "/images/684.jpg", price: 350, rating: 5 },
];

const onSale: Product[] = [
  { id: "hair-oil-s", name: "Organic Hair Oil", image: "/images/684.jpg", price: 380, rating: 3.5 },
  { id: "hair-pack-s", name: "Organic Hair Pack", image: "/images/684.jpg", price: 250, rating: 2 },
  { id: "hair-tonic-s", name: "Hair Growth Tonic", image: "/images/684.jpg", price: 350, rating: 5 },
];

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => {
        const filled = value >= s;
        const half = !filled && value >= s - 0.5;
        return (
          <svg key={s} viewBox="0 0 20 20" className="h-3.5 w-3.5">
            {half ? (
              <>
                <defs>
                  <linearGradient id={`h${s}`}>
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="#e5e7eb" />
                  </linearGradient>
                </defs>
                <path
                  d="M10 1.5l2.7 5.7 6.3.6-4.7 4.3 1.2 6.2L10 15.6 4.5 18.3l1.2-6.2L1 7.8l6.3-.6L10 1.5z"
                  fill={`url(#h${s})`}
                />
              </>
            ) : (
              <path
                d="M10 1.5l2.7 5.7 6.3.6-4.7 4.3 1.2 6.2L10 15.6 4.5 18.3l1.2-6.2L1 7.8l6.3-.6L10 1.5z"
                fill={filled ? "#f59e0b" : "#e5e7eb"}
              />
            )}
          </svg>
        );
      })}
    </div>
  );
}

function ProductRow({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="group flex items-center gap-3">
      <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="72px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-gray-800 group-hover:text-amber-600 transition-colors line-clamp-2 leading-snug">
          {product.name}
        </p>
        <Stars value={product.rating} />
        <div className="flex items-center gap-2">
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">
              {product.oldPrice.toLocaleString()}.00৳
            </span>
          )}
          <span className="text-sm font-semibold text-gray-900">
            {product.price.toLocaleString()}.00৳
          </span>
        </div>
      </div>
    </Link>
  );
}

function Column({ title, products }: { title: string; products: Product[] }) {
  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-base font-semibold text-gray-900 border-b border-gray-100 pb-3">
        {title}
      </h3>
      {products.map((p) => (
        <ProductRow key={p.id} product={p} />
      ))}
    </div>
  );
}

const RatingsSection = () => {
  return (
    <section className="py-12 bg-red-300/30">
      <Container className="mx-auto max-w-[1570px] px-4">
        <div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <Column title="Top Rated" products={topRated} />
            <Column title="Best Selling" products={bestSelling} />
            <Column title="On Sale" products={onSale} />

            <div className="flex flex-col gap-5">
              <h3 className="text-base font-semibold text-gray-900 border-b border-gray-100 pb-3">
                Featured
              </h3>
              <p className="text-sm text-gray-400">কোনো ফিচারড পণ্য নেই।</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default RatingsSection;