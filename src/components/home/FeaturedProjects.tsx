"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import projects from "@/lib/data/projects.json";

// Map project types to gradients
const typeGradients: Record<string, string> = {
  "Town Planning": "from-blue-500 to-cyan-500",
  "Architecture": "from-purple-500 to-pink-500",
  "Engineering": "from-amber-500 to-orange-500",
  "Survey": "from-green-500 to-emerald-500",
  "Project Management": "from-rose-500 to-red-500",
};

// Extract year from duration string
const extractYear = (duration: string): string => {
  const match = duration.match(/\b(20\d{2})\b/);
  return match ? match[1] : duration;
};

export default function FeaturedProjects() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Get featured projects (only those with images)
  const featuredProjects = projects
    .filter((p) => p.images && p.images.length > 0)
    .slice(0, 6);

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
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-4">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Portfolio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-6">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground">
            Transforming visions into reality across Pakistan
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-12">
          {featuredProjects.map((project, index) => {
            const gradient = typeGradients[project.type] || "from-gray-500 to-gray-600";
            const projectHref = project.hasDetailPage ? `/projects/${project.id}` : "/projects";
            const imageUrl = project.images?.[0] || "/images/placeholder-project.jpg";
            const year = extractYear(project.duration);

            return (
              <Link
                key={project.id}
                href={projectHref}
                className={`group relative overflow-hidden rounded-3xl bg-card border border-border/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <Image
                    src={imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                  {/* Dark overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Type Badge */}
                  <div className="inline-flex items-center gap-2 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${gradient} text-white`}>
                      {project.type}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
                    {project.title}
                  </h3>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      <span>{year}</span>
                    </div>
                  </div>

                  {/* View Project Link */}
                  <div className="flex items-center gap-2 text-sm font-semibold text-accent group-hover:gap-4 transition-all">
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>

                {/* Decorative element */}
                <div className={`absolute -bottom-20 -right-20 w-48 h-48 bg-gradient-to-br ${gradient} opacity-0 rounded-full blur-3xl group-hover:opacity-20 transition-opacity duration-500`} />
              </Link>
            );
          })}
        </div>

        {/* View All Button */}
        <div className={`text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-white bg-primary rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105"
          >
            <span>Explore All Projects</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
