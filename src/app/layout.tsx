import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "City Designers (Pvt) Ltd - Professional Town Planning & Architecture",
  description:
    "City Designers provides professional town planning, architecture, and engineering services in Pakistan since 2005. Expertise in master planning, architectural design, and project management.",
  keywords: [
    "town planning Pakistan",
    "architecture Lahore",
    "housing scheme design",
    "master planning",
    "architectural services",
    "engineering design",
    "City Designers",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
