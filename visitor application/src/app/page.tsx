import HeroSection from "@/components/hero/HeroSection";
import StorySection from "@/components/story/StorySection";
import ProductShowcase from "@/components/products/ProductShowcase";
import StainShowcase from "@/components/stain/StainShowcase";
import WhyChooseUs from "@/components/why/WhyChooseUs";
import InstagramReels from "@/components/reels/InstagramReels";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StorySection />
      <ProductShowcase />
      <StainShowcase />
      <WhyChooseUs />
      <InstagramReels />
      <Footer />
    </main>
  );
}
