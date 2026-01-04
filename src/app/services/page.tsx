"use client";

import { useState, useEffect, useRef } from "react";
import { MapPinned, Building, Zap, ClipboardList, Briefcase, CheckCircle2 } from "lucide-react";
import servicesData from "@/lib/data/services.json";
import BackToTop from "@/components/common/BackToTop";

// Note: Client components cannot export metadata directly.
// Metadata is added via generateMetadata in a parent Server Component or layout

const iconMap: Record<string, any> = {
  MapPinned,
  Building,
  Zap,
  ClipboardList,
  Briefcase,
};

const services = servicesData.map((service) => ({
  ...service,
  icon: iconMap[service.icon],
}));

export default function ServicesPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(null);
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
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-primary/5 via-background to-background overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <Briefcase className="w-4 h-4" />
              <span>Our Services</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary mb-6">
              Comprehensive Solutions
            </h1>
            <p className="mx-auto max-w-3xl text-lg sm:text-xl text-muted-foreground">
              From planning to execution, we provide end-to-end services for all your urban development needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={sectionRef} className="py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.href.split('#')[1]}
                className={`group relative overflow-hidden rounded-3xl bg-card border border-border/50 p-8 transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                } ${activeService === service.id ? 'ring-2 ring-primary' : ''}`}
                style={{ transitionDelay: `${index * 50}ms` }}
                onMouseEnter={() => setActiveService(service.id)}
                onMouseLeave={() => setActiveService(null)}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-200`} />

                <div className="relative">
                  {/* Icon */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.gradient} shadow-lg transition-transform duration-200 group-hover:scale-110`}>
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-6xl font-bold text-primary/5">0{service.id}</div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-4 group-hover:text-accent transition-colors duration-200">
                    {service.name}
                  </h3>

                  {/* Description List */}
                  <div className="space-y-3">
                    {service.description.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className={`h-5 w-5 mt-0.5 flex-shrink-0 text-accent`} />
                        <span className="text-muted-foreground leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative element */}
                <div className={`absolute -bottom-20 -right-20 w-48 h-48 bg-gradient-to-br ${service.gradient} opacity-0 rounded-full blur-3xl group-hover:opacity-20 transition-opacity duration-200`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-card to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-accent p-12 sm:p-16 text-center">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="mx-auto max-w-2xl text-lg sm:text-xl text-white/90 mb-8">
                Let's discuss how we can help bring your vision to life
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 text-lg font-semibold text-primary bg-white rounded-full transition-all duration-200 hover:shadow-2xl hover:scale-105"
                >
                  Get Started
                </a>
                <a
                  href="/projects"
                  className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-white/10 backdrop-blur-sm border border-white/20 rounded-full transition-all duration-200 hover:bg-white/20 hover:scale-105"
                >
                  View Projects
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BackToTop />
    </main>
  );
}
