"use client";

import { Building2, Users, Award, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import companyData from "@/lib/data/company.json";

// Map icon names to actual icon components
const iconMap: Record<string, any> = {
  Building2,
  Users,
  Award,
  MapPin,
};

// Transform stats data to include icon components
const stats = companyData.stats.map((stat) => ({
  ...stat,
  icon: iconMap[stat.icon],
}));

export default function AboutSection() {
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
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-background to-card relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-4">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">About Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-6">
            Who We Are
          </h2>
          <div className="mx-auto max-w-3xl">
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {companyData.about}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`group relative overflow-hidden rounded-3xl bg-card border border-border/50 p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/10 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

              {/* Icon */}
              <div className="relative mb-6">
                <div className={`inline-flex rounded-2xl bg-gradient-to-br ${stat.color} p-4 shadow-lg`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="relative">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-2 transition-colors group-hover:text-accent">
                  {stat.value}
                </div>
                <div className="text-base sm:text-lg font-medium text-muted-foreground">
                  {stat.name}
                </div>
              </div>

              {/* Decorative element */}
              <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
