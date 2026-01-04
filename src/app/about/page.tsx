"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Building2, Users, Award, MapPin, Target, Eye, Heart } from "lucide-react";
import companyData from "@/lib/data/company.json";
import teamData from "@/lib/data/team.json";
import BackToTop from "@/components/common/BackToTop";

export default function AboutPage() {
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

  const iconMap: Record<string, any> = {
    Building2,
    Award,
    Users,
    MapPin,
  };

  const stats = companyData.stats.map((stat) => ({
    ...stat,
    icon: iconMap[stat.icon],
  }));

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-primary/5 via-background to-background overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <Building2 className="w-4 h-4" />
              <span>About Us</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary mb-6">
              {companyData.name}
            </h1>
            <p className="mx-auto max-w-3xl text-lg sm:text-xl text-muted-foreground">
              {companyData.about}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 p-6 transition-all duration-200 hover:scale-105 hover:shadow-xl"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-200`} />
                <div className="relative">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-3`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm uppercase tracking-wider mb-4">
                <Target className="w-4 h-4" />
                <span>Our Story</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-primary mb-6">
                Established in {companyData.established}
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>{companyData.description}</p>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <Eye className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-primary mb-1">Our Vision</div>
                    <div className="text-sm italic">"{companyData.tagline}"</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                    <Building2 className="h-8 w-8 mb-3" />
                    <div className="text-sm font-medium">Registered Company</div>
                    <div className="text-xs opacity-90 mt-1">{companyData.registeredWith}</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                    <MapPin className="h-8 w-8 mb-3" />
                    <div className="text-sm font-medium">Location</div>
                    <div className="text-xs opacity-90 mt-1">{companyData.location}</div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white">
                    <Users className="h-8 w-8 mb-3" />
                    <div className="text-sm font-medium">Expert Team</div>
                    <div className="text-xs opacity-90 mt-1">Experienced Professionals</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 text-white">
                    <Heart className="h-8 w-8 mb-3" />
                    <div className="text-sm font-medium">Client Focused</div>
                    <div className="text-xs opacity-90 mt-1">Quality & Excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={sectionRef} className="py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-card to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <Users className="w-4 h-4" />
              <span>Our Team</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-6">
              Meet Our Experts
            </h2>
            <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground">
              Dedicated professionals committed to delivering excellence
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teamData.map((member, index) => (
              <div
                key={member.name}
                className={`group relative overflow-hidden rounded-3xl bg-card border border-border/50 transition-all duration-200 hover:scale-105 hover:shadow-2xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {/* Photo */}
                <div className="relative h-80 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-200 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-1">{member.name}</h3>
                  <p className="text-sm text-accent font-medium mb-3">{member.position}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {member.description}
                  </p>

                  {/* Specialities */}
                  {member.specialities && (
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <div className="text-xs font-semibold text-primary mb-2">Specialities</div>
                      <div className="text-xs text-muted-foreground line-clamp-2">
                        {member.specialities}
                      </div>
                    </div>
                  )}
                </div>

                {/* Decorative element */}
                <div className="absolute -bottom-16 -right-16 w-40 h-40 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 rounded-full blur-3xl group-hover:opacity-100 transition-opacity duration-200" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <BackToTop />
    </main>
  );
}
