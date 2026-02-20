import Navbar from "@/components/common/Navbar";
import HeroSection from "@/components/ui/HeroSection";
import FeaturedCategories from "@/components/ui/FeaturedCategories";
import ShopByRoom from "@/components/ui/ShopByRoom";
import NewArrivals from "@/components/ui/NewArrivals";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <FeaturedCategories />
      <ShopByRoom />
      <NewArrivals />
      <Footer />
    </main>
  );
}
