import TopBar from "@/src/components/TopBar";
import Header from "@/src/components/Header";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";

export default function ContactPage() {
  return (
    <main>
      <TopBar />
      <Header />
      <Navbar />

      <section className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="mb-8 border-b border-gray-100 pb-4 text-2xl font-bold text-gray-900">
          Contact Us
        </h1>

        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="text-base font-semibold text-gray-900">যোগাযোগ করুন</h2>
            <p className="mt-2 text-sm text-gray-600">Hotline: 09644-506070</p>
            <p className="mt-1 text-sm text-gray-600">Email: artsofpiya18@gmail.com</p>

            <h2 className="mt-6 text-base font-semibold text-gray-900">Our Outlets</h2>
            <ul className="mt-2 space-y-2 text-sm text-gray-600">
              <li>Chattogram: Shop No:11, Level-2, Bali Arcade, Chawkbazar.</li>
              <li>Dhaka: Shop No: 202, Genetic Plaza, Dhanmondi 27.</li>
              <li>Rajshahi: Rani Bazar, New Market Road.</li>
              <li>Rangpur: House 71, Kamal Kachna, G L Roy Road.</li>
            </ul>
          </div>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="আপনার নাম"
              className="rounded border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-brand-green"
            />
            <input
              type="email"
              placeholder="ইমেইল"
              className="rounded border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-brand-green"
            />
            <textarea
              placeholder="আপনার বার্তা"
              rows={5}
              className="rounded border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-brand-green"
            />
            <button
              type="submit"
              className="rounded bg-brand-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-green-dark"
            >
              পাঠিয়ে দিন
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
