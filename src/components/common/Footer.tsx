import Link from "next/link";
import Image from "next/image";
import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

const navigation = {
  services: [
    { name: "Town Planning", href: "/services#town-planning" },
    { name: "Architecture & Design", href: "/services#architecture" },
    { name: "Engineering & Design", href: "/services#engineering" },
    { name: "Surveys & Studies", href: "/services#surveys" },
    { name: "Project Management", href: "/services#management" },
  ],
  company: [
    { name: "About Us", href: "/#about" },
    { name: "Our Team", href: "/team" },
    { name: "Professional Recognitions", href: "/recognitions" },
    { name: "Contact", href: "/contact" },
  ],
  quickLinks: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    { name: "Facebook", href: "https://www.facebook.com/Architectue", icon: Facebook },
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Instagram", href: "#", icon: Instagram },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            {/* Logo */}
            <div className="mb-4">
              <div className="relative w-16 h-16">
                <Image
                  src="/logo.png"
                  alt="City Designers Logo"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4">CITY DESIGNERS</h3>
            <p className="text-sm mb-4">
              Professional Town Planning, Architecture & Engineering Services
            </p>
            <p className="text-sm font-semibold text-accent">
              Established 2005
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  H-361/6, A Block, Shalimar Housing Scheme,
                  Daroghawala, Lahore
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <a href="tel:03321753009" className="text-sm hover:text-accent transition-colors">
                  0332-1753009
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <a href="tel:03224017389" className="text-sm hover:text-accent transition-colors">
                  0322-4017389
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:info.citydesigners@gmail.com"
                  className="text-sm hover:text-accent transition-colors"
                >
                  info.citydesigners@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links & Social */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 mb-6">
              {navigation.quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Follow Us
            </h3>
            <div className="flex space-x-4">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition-colors"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <p className="text-sm text-center text-gray-400">
            &copy; {new Date().getFullYear()} City Designers (Pvt) Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
