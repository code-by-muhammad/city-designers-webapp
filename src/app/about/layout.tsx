import type { Metadata } from "next";
import { siteConfig, ogImageConfig, getOpenGraphUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "About Us & Our Team",
  description:
    `Learn about ${siteConfig.company.name} - ${siteConfig.company.registeredWith} registered town planning and architecture firm established in ${siteConfig.company.established}. Meet our expert team of planners, architects, engineers, and project managers serving Pakistan.`,
  keywords: [
    "about City Designers",
    "town planning company Pakistan",
    "SECP registered architects",
    "professional planners Lahore",
    "architecture firm Pakistan",
    "urban planning team",
    "experienced architects Pakistan",
    "City Designers team",
  ],
  openGraph: {
    title: `About Us & Our Team | ${siteConfig.name}`,
    description:
      `${siteConfig.company.registeredWith} registered town planning and architecture firm established in ${siteConfig.company.established}. Meet our expert team serving Pakistan.`,
    url: getOpenGraphUrl("/about"),
    type: "website",
    images: [
      {
        url: "/og-about.jpg",
        width: ogImageConfig.width,
        height: ogImageConfig.height,
        alt: `${siteConfig.name} Team - Professional Town Planners & Architects`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About Us & Our Team | ${siteConfig.name}`,
    description:
      `${siteConfig.company.registeredWith} registered town planning and architecture firm established in ${siteConfig.company.established}.`,
    images: ["/twitter-about.jpg"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
