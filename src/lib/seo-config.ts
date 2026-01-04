/**
 * SEO Configuration
 * Centralized configuration for all SEO-related values
 * Uses environment variables for easy updates
 */

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "City Designers",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://citydesignerspk.com",
  company: {
    name: process.env.NEXT_PUBLIC_COMPANY_NAME || "City Designers (Pvt) Ltd",
    email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "info.citydesigners@gmail.com",
    phone: {
      primary: process.env.NEXT_PUBLIC_COMPANY_PHONE_PRIMARY || "0332-1753009",
      secondary: process.env.NEXT_PUBLIC_COMPANY_PHONE_SECONDARY || "0322-4017389",
    },
    address: "H-361/6, A Block, Shalimar Housing Scheme, Daroghawala, Lahore",
    established: 2005,
    registeredWith: "SECP (Securities and Exchange Commission of Pakistan)",
  },
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/Architectue/?ref=br_rs",
    twitter: process.env.NEXT_PUBLIC_TWITTER_HANDLE || "@citydesigners",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    bing: process.env.NEXT_PUBLIC_BING_VERIFICATION,
  },
} as const;

/**
 * Default OpenGraph image configuration
 * Images should be placed in public/ directory
 */
export const ogImageConfig = {
  width: 1200,
  height: 630,
  type: "image/jpeg",
} as const;

/**
 * Generate OpenGraph URL for a path
 */
export function getOpenGraphUrl(path: string = ""): string {
  const url = new URL(path, siteConfig.url);
  return url.toString();
}

/**
 * Generate image URL for OpenGraph/Twitter
 */
export function getImageUrl(imagePath: string): string {
  return new URL(imagePath, siteConfig.url).toString();
}
