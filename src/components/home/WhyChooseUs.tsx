"use client";

import { Award, Users, Layers, CheckCircle, Star, Lightbulb, Shield, TrendingUp, Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import companyData from "@/lib/data/company.json";

// Map icon names to actual icon components
const iconMap: Record<string, any> = {
  Award,
  Users,
  Layers,
  CheckCircle,
  Star,
  Lightbulb,
  Shield,
  TrendingUp,
  Heart,
};

// Transform benefits data to include icon components
const benefits = companyData.whyChooseUs.map((benefit) => ({
  ...benefit,
  icon: iconMap[benefit.icon],
}));

export default function WhyChooseUs() {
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
    <section ref={sectionRef} className="py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-card to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            <Star className="w-4 h-4" />
            <span>Why Choose Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-6">
            Why Work With City Designers?
          </h2>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground">
            Trusted expertise in town planning, architecture, and engineering
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.id}
              className={`group relative overflow-hidden rounded-3xl bg-card border border-border/50 p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

              <div className="flex items-start gap-6 relative">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className={`rounded-2xl bg-gradient-to-br ${benefit.gradient} p-4 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-primary mb-3 transition-colors group-hover:text-accent">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>

              {/* Decorative element */}
              <div className={`absolute -bottom-16 -right-16 w-40 h-40 bg-gradient-to-br ${benefit.gradient} opacity-0 rounded-full blur-3xl group-hover:opacity-20 transition-opacity duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
