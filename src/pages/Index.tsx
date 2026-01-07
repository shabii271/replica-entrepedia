import PromoBanner from "@/components/landing/PromoBanner";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProductCarousel from "@/components/landing/ProductCarousel";
import TrustLogos from "@/components/landing/TrustLogos";
import MasterLibrary from "@/components/landing/MasterLibrary";
import UseCases from "@/components/landing/UseCases";
import SocialProof from "@/components/landing/SocialProof";
import Testimonials from "@/components/landing/Testimonials";
import CustomProducts from "@/components/landing/CustomProducts";
import ReviewsWall from "@/components/landing/ReviewsWall";
import FreeResources from "@/components/landing/FreeResources";
import ProductGrid from "@/components/landing/ProductGrid";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <PromoBanner />
      <Navbar />
      <HeroSection />
      <ProductCarousel />
      <TrustLogos />
      <MasterLibrary />
      <UseCases />
      <SocialProof />
      <Testimonials />
      <CustomProducts />
      <ReviewsWall />
      <FreeResources />
      <ProductGrid />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
