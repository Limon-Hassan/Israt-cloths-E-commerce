import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Organic & Natural", image: "/images/loson.jpg", href: "/category/organic-natural" },
  { name: "Women's Clothing", image: "/images/84884.jpg", href: "/shop" },
  { name: "China Collection", image: "/images/684.jpg", href: "/category/china-collection" },
  { name: "Bags & Shoes", image: "/images/548.jpg", href: "/category/bags-shoes" },
  { name: "Winter Collection", image: "/images/8589.jpg", href: "/category/winter-collection" },
  { name: "Jewellery", image: "/images/989.jpg", href: "/category/jewellery" },
  { name: "Accessories", image: "/images/2-1.jpg", href: "/category/accessories" },
];

export default function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Shop by Categories</h2>
        <p className="mt-1 text-sm italic text-gray-500">
          Discover your perfect pair with our curated categories
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 sm:grid-cols-4 lg:grid-cols-7">
        {categories.map((c) => (
          <Link key={c.name} href={c.href} className="group flex flex-col items-center text-center">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="160px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <span className="mt-3 text-sm font-medium text-gray-700 group-hover:text-brand-green">
              {c.name}
            </span>
          </Link>
        ))}
      </div>

      {/* Promo banners grid */}
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <Link
          href="/category/dress"
          className="relative col-span-1 row-span-2 flex min-h-[420px] items-stretch overflow-hidden rounded-lg bg-sky-50 lg:row-span-2"
        >
          <Image
            src="/images/banners/dress-banner.jpg"
            alt="Dress & Skirt Set"
            fill
            className="object-cover"
          />
          <div className="absolute left-0 top-8 flex flex-col gap-2">
            <span className="bg-blue-900 px-4 py-2 text-xl font-extrabold text-white">DRESS</span>
            <span className="-rotate-90 self-start bg-rose-600 px-4 py-2 text-xl font-extrabold text-white">
              SKIRT SET
            </span>
          </div>
        </Link>

        <Link
          href="/category/anarkali"
          className="relative flex min-h-[200px] overflow-hidden rounded-lg bg-emerald-50"
        >
          <Image src="/images/banners/anarkali-green.jpg" alt="Anarkali" fill className="object-cover" />
          <span className="absolute left-0 top-3 -rotate-90 bg-rose-600 px-3 py-1 text-sm font-extrabold text-white">
            ANARKALI
          </span>
          <span className="absolute right-3 top-3 bg-black px-3 py-1 text-sm font-extrabold text-white">
            DRESS
          </span>
        </Link>

        <Link
          href="/category/anarkali"
          className="relative flex min-h-[200px] overflow-hidden rounded-lg bg-sky-50"
        >
          <Image src="/images/banners/anarkali-blue.jpg" alt="Anarkali" fill className="object-cover" />
          <span className="absolute left-0 top-3 -rotate-90 bg-blue-900 px-3 py-1 text-sm font-extrabold text-white">
            ANARKALI
          </span>
          <span className="absolute right-3 top-3 bg-black px-3 py-1 text-sm font-extrabold text-white">
            DRESS
          </span>
        </Link>

        <Link
          href="/category/organic-natural"
          className="relative col-span-2 flex min-h-[200px] items-center overflow-hidden rounded-lg bg-lime-50 lg:col-span-2"
        >
          <Image
            src="/images/banners/organic-banner.jpg"
            alt="Organic Product"
            fill
            className="object-cover opacity-90"
          />
          <div className="relative z-10 px-8">
            <h3 className="font-serif text-3xl font-semibold text-gray-900 sm:text-4xl">Organic Product</h3>
            <span className="mt-2 inline-block bg-red-600 px-3 py-1 text-xs font-bold text-white">
              SIGNATURE PRODUCT
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
