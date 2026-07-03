import Container from "./container/Container";

const features = [
  {
    label: "সারা দেশে ক্যাশ অন হোম ডেলিভারি",
    src: "/icons/delivery-man.png",
    alt: "delivery man",
  },
  {
    label: "সহজ এবং নিরাপদ পেমেন্ট",
    src: "/icons/taka.png",
    alt: "taka",
  },
  {
    label: "সার্বক্ষণিক কাস্টমার সাপোর্ট",
    src: "/icons/support.png",
    alt: "support",
  },
  {
    label: "শতভাগ কোয়ালিটির নিশ্চয়তা",
    src: "/icons/order-2.png",
    alt: "order-2.png",
  },
];

export default function FeaturesBar() {
  return (
    <section className=" px-4 py-15 bg-red-300/30">
      <Container className="mx-auto max-w-7xl" >
      <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
        {features.map((f) => (
          <div key={f.label} className="flex flex-col items-center gap-3">
            <img src={f.src} alt={f.alt} className="h-12 w-12 object-contain" />
            <p className="text-sm font-bold text-gray-700">{f.label}</p>
          </div>
        ))}
        </div>
      </Container>
    </section>
  );
}