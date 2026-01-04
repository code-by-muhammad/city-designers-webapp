import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CTASection from "@/components/home/CTASection";
import BackToTop from "@/components/common/BackToTop";
import { siteConfig, ogImageConfig, getOpenGraphUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Home",
  description:
    `${siteConfig.company.name} - Leading town planning, architecture, and engineering firm in Pakistan since ${siteConfig.company.established}. Expert master planning, architectural design, and project management services across Lahore, Islamabad, and beyond.`,
  keywords: [
    "town planning Pakistan",
    "architecture Lahore",
    "master planning services",
    "urban planning Pakistan",
    "housing scheme design",
    "architectural design Pakistan",
    "project management Pakistan",
    "City Designers Lahore",
  ],
  openGraph: {
    title: `${siteConfig.company.name} - Professional Town Planning & Architecture`,
    description:
      `Leading town planning, architecture, and engineering firm in Pakistan since ${siteConfig.company.established}. Expert services across Lahore, Islamabad, and beyond.`,
    url: getOpenGraphUrl("/"),
    type: "website",
    images: [
      {
        url: "/og-home.jpg",
        width: ogImageConfig.width,
        height: ogImageConfig.height,
        alt: `${siteConfig.name} - Professional Town Planning & Architecture`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.company.name} - Professional Town Planning & Architecture`,
    description:
      `Leading town planning, architecture, and engineering firm in Pakistan since ${siteConfig.company.established}.`,
    images: ["/twitter-home.jpg"],
  },
};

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
