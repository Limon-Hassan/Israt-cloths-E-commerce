import TopBar from "@/src/components/TopBar";
import Header from "@/src/components/Header";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";

const blogs = [
  { title: "শীতের ফ্যাশন গাইড ২০২৬", excerpt: "এই শীতে কীভাবে স্টাইলিশ ও কমফোর্টেবল থাকবেন তার কিছু টিপস।" },
  { title: "অর্গানিক হেয়ার কেয়ার রুটিন", excerpt: "প্রাকৃতিক উপাদানে চুলের যত্ন নেওয়ার সহজ উপায়।" },
  { title: "জামদানি শাড়ির ইতিহাস ও যত্ন", excerpt: "জামদানি শাড়ি কীভাবে যত্নে রাখবেন দীর্ঘদিন।" },
];

export default function BlogsPage() {
  return (
    <main>
      <TopBar />
      <Header />
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="mb-8 border-b border-gray-100 pb-4 text-2xl font-bold text-gray-900">Blogs</h1>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((b) => (
            <article key={b.title} className="rounded-lg border border-gray-100 p-5 shadow-sm">
              <div className="mb-4 aspect-[4/3] w-full rounded bg-gray-100" />
              <h2 className="text-base font-semibold text-gray-900">{b.title}</h2>
              <p className="mt-2 text-sm text-gray-600">{b.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
