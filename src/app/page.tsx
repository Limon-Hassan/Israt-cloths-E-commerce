import TopBar from "@/src/components/TopBar";
import Header from "@/src/components/Header";
import Navbar from "@/src/components/Navbar";
import HeroSlider from "@/src/components/HeroSlider";
import FeaturesBar from "@/src/components/FeaturesBar";
import CategoriesSection from "@/src/components/CategoriesSection";
import RatingsSection from "@/src/components/RatingsSection";
import Footer from "@/src/components/Footer";

export default function Home() {
  return (
    <main>
      <TopBar />
      <Header />
      <Navbar />
      <HeroSlider />
      <FeaturesBar />
      <CategoriesSection />
      <RatingsSection />
      <Footer />
    </main>
  );
}
