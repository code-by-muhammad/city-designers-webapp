import type { Metadata } from "next";
import { siteConfig, ogImageConfig, getOpenGraphUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Comprehensive town planning, architecture, and engineering services. Expert in master planning, architectural design, structural engineering, 3D visualization, surveys, and project management across Pakistan.",
  keywords: [
    "town planning services",
    "master planning Pakistan",
    "architectural design services",
    "structural engineering",
    "3D architectural visualization",
    "urban design",
    "project management services",
    "topographical surveys",
    "infrastructure design",
    "housing scheme planning",
  ],
  openGraph: {
    title: `Our Services | ${siteConfig.name}`,
    description:
      "Comprehensive town planning, architecture, and engineering services across Pakistan. Expert master planning, design, and project management.",
    url: getOpenGraphUrl("/services"),
    type: "website",
    images: [
      {
        url: "/og-services.jpg",
        width: ogImageConfig.width,
        height: ogImageConfig.height,
        alt: `${siteConfig.name} Services - Town Planning, Architecture & Engineering`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Our Services | ${siteConfig.name}`,
    description:
      "Comprehensive town planning, architecture, and engineering services across Pakistan.",
    images: ["/twitter-services.jpg"],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
