import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { siteConfig, ogImageConfig } from "@/lib/seo-config";
import { OrganizationJsonLd, LocalBusinessJsonLd, WebSiteJsonLd } from "@/components/common/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.company.name} - Professional Town Planning & Architecture`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    `${siteConfig.company.name} provides professional town planning, architecture, and engineering services in Pakistan since ${siteConfig.company.established}. Expertise in master planning, architectural design, and project management.`,
  keywords: [
    "town planning Pakistan",
    "architecture Lahore",
    "housing scheme design",
    "master planning",
    "architectural services",
    "engineering design",
    "City Designers",
    "urban planning Pakistan",
    "structural design",
    "3D architectural design",
    "project management Pakistan",
    "SECP registered architects",
  ],
  authors: [{ name: siteConfig.company.name }],
  creator: siteConfig.company.name,
  publisher: siteConfig.company.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteConfig.url,
    title: `${siteConfig.company.name} - Professional Town Planning & Architecture`,
    description:
      `${siteConfig.company.name} provides professional town planning, architecture, and engineering services in Pakistan since ${siteConfig.company.established}. Expertise in master planning, architectural design, and project management.`,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-image.jpg", // Create this image (1200x630px)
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
      `${siteConfig.company.name} provides professional town planning, architecture, and engineering services in Pakistan since ${siteConfig.company.established}.`,
    images: ["/twitter-image.jpg"], // Create this image (1200x630px)
    creator: siteConfig.social.twitter,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: siteConfig.verification.google,
    other: {
      bing: siteConfig.verification.bing || "",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <OrganizationJsonLd />
        <LocalBusinessJsonLd />
        <WebSiteJsonLd />
      </head>
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
