"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Team", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // On non-home pages, always show scrolled state for visibility
  const showScrolledState = !isHomePage || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Update scrolled state
      setIsScrolled(currentScrollY > 10);

      // Hide navbar when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down & past 100px
        setIsVisible(false);
        setIsMobileMenuOpen(false); // Close mobile menu when hiding navbar
      } else {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        showScrolledState
          ? "bg-background/95 backdrop-blur-lg shadow-lg border-b border-border/50"
          : "bg-transparent"
      } ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="City Designers Logo"
                fill
                sizes="(max-width: 640px) 48px, 56px"
                className="object-contain transition-transform duration-300 group-hover:scale-110"
                priority
              />
            </div>
            <span className={`hidden sm:block text-xl sm:text-2xl font-bold transition-colors duration-300 ${
              showScrolledState ? "text-primary" : "text-white"
            } group-hover:text-accent`}>
              CITY DESIGNERS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  showScrolledState
                    ? "text-foreground hover:text-accent hover:bg-accent/10"
                    : "text-white/90 hover:text-accent hover:bg-white/10"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-4 group relative inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-primary bg-accent rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-accent/50 hover:scale-105"
            >
              <span className="relative z-10">Get a Quote</span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent/80 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className={`md:hidden inline-flex items-center justify-center rounded-lg p-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent ${
              showScrolledState
                ? "text-foreground hover:bg-accent/10 hover:text-accent"
                : "text-white hover:bg-white/10 hover:text-accent"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
    </header>

    {/* Mobile menu backdrop */}
    {isMobileMenuOpen && (
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm md:hidden z-[100] animate-in fade-in duration-200"
        onClick={() => setIsMobileMenuOpen(false)}
      />
    )}

    {/* Mobile menu */}
    <div
      className={`fixed top-0 right-0 bottom-0 w-72 bg-background/98 backdrop-blur-xl md:hidden z-[110] shadow-2xl transition-transform duration-200 ease-out ${
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex flex-col h-full overflow-y-auto">
        {/* Close button */}
        <div className="flex items-center justify-between p-6 border-b border-border/50">
          <span className="text-lg font-bold text-primary">Menu</span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-lg hover:bg-accent/10 transition-colors duration-200"
            aria-label="Close menu"
          >
            <X className="h-6 w-6 text-foreground" />
          </button>
        </div>

        {/* Menu items */}
        <div className="flex flex-col px-6 py-4 space-y-2">
          {navigation.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative overflow-hidden rounded-2xl px-5 py-4 text-base font-medium text-foreground hover:text-accent transition-all duration-200 hover:bg-accent/5"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="relative z-10">{item.name}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </Link>
          ))}
          <div className="pt-6">
            <Link
              href="/contact"
              className="block w-full rounded-2xl bg-gradient-to-r from-primary to-accent px-6 py-4 text-center text-base font-semibold text-white shadow-lg hover:shadow-xl hover:shadow-accent/30 transition-all duration-200 hover:scale-105"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
