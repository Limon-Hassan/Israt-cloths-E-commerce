import Image from "next/image";
import Link from "next/link";

type Item = {
  id: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  rating?: number;
};

const topRated: Item[] = [
  { id: "jamdani", name: "Unstitched Exclusive Jamdani", image: "/images/products/jamdani.jpg", price: 2500, oldPrice: 2750, rating: 5 },
  { id: "shreya", name: "Shreya", image: "/images/products/kolka.jpg", price: 1855, oldPrice: 2650, rating: 5 },
  { id: "megha", name: "Megha", image: "/images/products/janvi.jpg", price: 1855, oldPrice: 2650, rating: 5 },
];

const bestSelling: Item[] = [
  { id: "hair-oil", name: "Organic Hair Oil", image: "/images/products/hair-oil-p.jpg", price: 380, rating: 3.5 },
  { id: "hair-pack", name: "Organic Hair Pack", image: "/images/products/hair-pack.jpg", price: 250, rating: 2 },
  { id: "hair-tonic", name: "Hair Growth Tonic", image: "/images/products/hair-tonic.jpg", price: 350, rating: 5 },
];

const onSale: Item[] = bestSelling;

function Stars({ value = 0 }: { value?: number }) {
  return (
    <div className="flex items-center text-amber-400">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} viewBox="0 0 20 20" fill={s <= Math.round(value) ? "currentColor" : "#e5e7eb"} className="h-3.5 w-3.5">
          <path d="M10 1.5l2.7 5.7 6.3.6-4.7 4.3 1.2 6.2L10 15.6 4.5 18.3l1.2-6.2L1 7.8l6.3-.6L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

function ItemRow({ item }: { item: Item }) {
  return (
    <Link href={`/product/${item.id}`} className="flex items-center gap-3 group">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded">
        <Image src={item.image} alt={item.name} fill className="object-cover" />
      </div>
      <div>
        <p className="text-sm text-gray-800 group-hover:text-brand-green">{item.name}</p>
        {item.rating !== undefined && <Stars value={item.rating} />}
        <p className="mt-0.5 text-sm">
          {item.oldPrice && <span className="mr-1 text-gray-400 line-through">{item.oldPrice.toLocaleString()}৳</span>}
          <span className="font-semibold text-gray-900">{item.price.toLocaleString()}৳</span>
        </p>
      </div>
    </Link>
  );
}

const promoStrips = [
  { titleBn: "গোলাপের গুড়া", price: "১৫০/-", image: "/images/banners/rose-powder.jpg", bg: "bg-emerald-50" },
  { titleBn: "মেহেদী গুড়া", price: "১৫০/-", image: "/images/banners/henna-powder.jpg", bg: "bg-emerald-50" },
  { titleBn: "রাইস সোপ", price: "৪৩০/-", image: "/images/banners/rice-soap.jpg", bg: "bg-pink-50" },
];

export default function RatingsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      {/* Promo strips */}
      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        {promoStrips.map((p) => (
          <div key={p.titleBn} className={`relative flex items-center justify-between overflow-hidden rounded-lg ${p.bg} p-6`}>
            <div>
              <p className="text-xs text-gray-600">হারবাল প্রোডাক্ট</p>
              <p className="mt-1 text-lg font-bold text-gray-900">{p.titleBn}</p>
              <p className="text-base font-semibold text-gray-800">{p.price}</p>
            </div>
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-white shadow">
              <Image src={p.image} alt={p.titleBn} fill className="object-cover" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="mb-4 text-base font-semibold text-gray-900">Top Rated</h3>
          <div className="flex flex-col gap-4">
            {topRated.map((i) => (
              <ItemRow key={i.id} item={i} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-base font-semibold text-gray-900">Best Selling</h3>
          <div className="flex flex-col gap-4">
            {bestSelling.map((i) => (
              <ItemRow key={i.id} item={i} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-base font-semibold text-gray-900">On Sale</h3>
          <div className="flex flex-col gap-4">
            {onSale.map((i) => (
              <ItemRow key={i.id} item={i} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-base font-semibold text-gray-900">Featured</h3>
          <p className="text-sm text-gray-400">কোনো ফিচারড পণ্য নেই।</p>
        </div>
      </div>
    </section>
  );
}
