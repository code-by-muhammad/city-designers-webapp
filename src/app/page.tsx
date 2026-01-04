import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CTASection from "@/components/home/CTASection";
import BackToTop from "@/components/common/BackToTop";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <AboutSection />
      <ServicesShowcase />
      <FeaturedProjects />
      <WhyChooseUs />
      <CTASection />
      <BackToTop />
    </main>
  );
}
