"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-secondary animate-gradient bg-[length:200%_200%]" />

        {/* Overlay pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Animated shapes */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className={`text-center space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect text-white/90 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Transforming Visions into Reality Since 2005</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-tight">
              <span className="block mb-2">CITY</span>
              <span className="block bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
                DESIGNERS
              </span>
            </h1>
            <div className="inline-block px-6 py-2 rounded-full bg-white/10 backdrop-blur-sm">
              <p className="text-lg sm:text-xl text-white/90 font-medium">
                (PVT) LTD
              </p>
            </div>
          </div>

          {/* Subheading */}
          <p className="mx-auto max-w-3xl text-xl sm:text-2xl md:text-3xl text-white/95 font-light leading-relaxed">
            Professional Town Planning, Architecture &
            <span className="block mt-2 font-medium text-accent">Engineering Services</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link
              href="/projects"
              className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-primary bg-accent rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-accent/50 hover:scale-105"
            >
              <span className="relative z-10">Explore Our Projects</span>
              <ArrowRight className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent/80 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>

            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-white rounded-full overflow-hidden transition-all duration-300 hover:scale-105 glass-effect hover:bg-white/20"
            >
              <span className="relative z-10">Get a Quote</span>
              <ArrowRight className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Stats Quick View */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
            {[
              { value: "100+", label: "Projects" },
              { value: "20+", label: "Years" },
              { value: "9+", label: "Experts" },
              { value: "5+", label: "Cities" },
            ].map((stat, index) => (
              <div
                key={index}
                className="glass-effect rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105"
              >
                <div className="text-3xl sm:text-4xl font-bold text-accent mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="text-white/60 text-sm font-medium">Scroll to explore</span>
            <ChevronDown className="w-6 h-6 text-white/70" />
          </div>
        </div>
      </div>
    </section>
  );
}
