import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BestSellers from "@/components/home/BestSellers";
import NewArrivals from "@/components/home/NewArrivals";
import PromotionalBanner from "@/components/home/PromotionalBanner";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import InstagramGallery from "@/components/home/InstagramGallery";
export default function Page() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <BestSellers />
      <NewArrivals />
      <PromotionalBanner />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <InstagramGallery />
    </>
  );
}
