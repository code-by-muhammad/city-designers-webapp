import type { Metadata } from "next";
import { siteConfig, ogImageConfig, getOpenGraphUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    `Get in touch with ${siteConfig.company.name} for your town planning, architecture, and engineering needs. Located in ${siteConfig.company.address}. Call us at ${siteConfig.company.phone.primary} or email ${siteConfig.company.email}`,
  keywords: [
    "contact City Designers",
    "town planning consultation",
    "architecture consultation Lahore",
    "City Designers Lahore address",
    "hire town planner Pakistan",
    "architecture services contact",
    "project consultation",
  ],
  openGraph: {
    title: `Contact Us | ${siteConfig.name}`,
    description:
      `Get in touch with ${siteConfig.company.name} for your town planning, architecture, and engineering needs. Located in Lahore, Pakistan.`,
    url: getOpenGraphUrl("/contact"),
    type: "website",
    images: [
      {
        url: "/og-contact.jpg",
        width: ogImageConfig.width,
        height: ogImageConfig.height,
        alt: `Contact ${siteConfig.name} - Town Planning & Architecture`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Us | ${siteConfig.name}`,
    description:
      `Get in touch with ${siteConfig.company.name} for your town planning and architecture needs.`,
    images: ["/twitter-contact.jpg"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
