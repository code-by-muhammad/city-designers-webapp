"use client";

import Link from "next/link";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 sm:py-28 lg:py-32 bg-gradient-to-br from-primary via-primary/95 to-secondary overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
      </div>

      {/* Animated decorative shapes */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect text-white/90 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Let's Work Together</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Ready to Start Your Project?
          </h2>

          {/* Subheading */}
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-white/90 leading-relaxed">
            Let's discuss how we can bring your vision to life with our professional
            planning, design, and engineering services.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-primary bg-accent rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-accent/50 hover:scale-105"
            >
              <span className="relative z-10">Get a Free Consultation</span>
              <ArrowRight className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent/80 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>

            <Link
              href="/projects"
              className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-white rounded-full overflow-hidden transition-all duration-300 hover:scale-105 glass-effect hover:bg-white/20"
            >
              <span className="relative z-10">View Our Projects</span>
              <ArrowRight className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Phone Number */}
          <div className="pt-8">
            <div className="inline-flex items-center gap-3 glass-effect rounded-2xl px-6 py-4 text-white/90 hover:bg-white/20 transition-all duration-300">
              <div className="rounded-full bg-accent/20 p-3">
                <Phone className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <p className="text-sm text-white/70">Or call us directly</p>
                <a
                  href="tel:03321753009"
                  className="text-lg font-semibold hover:text-accent transition-colors"
                >
                  0332-1753009
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
