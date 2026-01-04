import type { Metadata } from "next";
import { siteConfig, ogImageConfig, getOpenGraphUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore our portfolio of completed town planning, architecture, and engineering projects across Pakistan. Housing schemes, master plans, architectural designs in Lahore, Islamabad, Kasur, Murree, and more.",
  keywords: [
    "town planning projects Pakistan",
    "housing schemes Lahore",
    "master planning projects",
    "architectural projects Pakistan",
    "urban development projects",
    "completed housing schemes",
    "City Designers portfolio",
    "planning projects Islamabad",
  ],
  openGraph: {
    title: `Our Projects | ${siteConfig.name}`,
    description:
      "Explore our portfolio of completed town planning and architectural projects across Pakistan.",
    url: getOpenGraphUrl("/projects"),
    type: "website",
    images: [
      {
        url: "/og-projects.jpg",
        width: ogImageConfig.width,
        height: ogImageConfig.height,
        alt: `${siteConfig.name} Projects Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Our Projects | ${siteConfig.name}`,
    description:
      "Explore our portfolio of completed town planning and architectural projects across Pakistan.",
    images: ["/twitter-projects.jpg"],
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
