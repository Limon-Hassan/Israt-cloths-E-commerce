import TopBar from "@/src/components/TopBar";
import Header from "@/src/components/Header";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import ProductCard, { Product } from "@/src/components/ProductCard";

const products: Product[] = [
  { id: "anindita", name: "Anindita", image: "/images/products/anindita.jpg", price: 2850, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" } },
  { id: "bonolotaa", name: "Bonolotaa Anarkali", image: "/images/products/bonolotaa.jpg", price: 3050, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" } },
  { id: "bilashi", name: "Bilashi", image: "/images/products/bilashi.jpg", price: 2850, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" } },
  { id: "joyotri", name: "Joyotri", image: "/images/products/joyotri.jpg", price: 2750, sizes: ["36", "38", "40"], badge: { text: "NEW ARRIVAL", color: "red" } },
];

export default function NewArrivalPage() {
  return (
    <main>
      <TopBar />
      <Header />
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="mb-8 border-b border-gray-100 pb-4 text-2xl font-bold text-gray-900">
          New Arrival
        </h1>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
