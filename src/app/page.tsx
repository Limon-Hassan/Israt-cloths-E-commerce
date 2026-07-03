import TopBar from "@/src/components/TopBar";
import Header from "@/src/components/Header";
import Navbar from "@/src/components/Navbar";
import MobileNavbar from "@/src/components/MobileNavbar";
import HeroSlider from "@/src/components/HeroSlider";
import FeaturesBar from "@/src/components/FeaturesBar";
import CategoriesSection from "@/src/components/CategoriesSection";
import RatingsSection from "@/src/components/RatingsSection";
import Footer from "@/src/components/Footer";
import Special_categories from "../components/Special_categories";
import Women_Clothing from "../components/Women_Clothing";
import Organic_categories from "../components/Organic_categories";
import Powder_Items from "../components/Powder_Items";

export default function Home() {
  return (
    <main>

      <div className="lg:hidden">
        <MobileNavbar />
      </div>

      <div className="hidden lg:block">
        <TopBar />
        <Header />
        <Navbar />
      </div>

      <HeroSlider />
      <FeaturesBar />
      <CategoriesSection />
      <Special_categories />
      <Women_Clothing />
      <Organic_categories />
      <Powder_Items />
      <RatingsSection />
      <Footer />
    </main>
  );
}