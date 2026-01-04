"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, CheckCircle, Filter, Briefcase, Users } from "lucide-react";
import projectsData from "@/lib/data/projects.json";
import BackToTop from "@/components/common/BackToTop";

const typeGradients: Record<string, string> = {
  "Town Planning": "from-blue-500 to-cyan-500",
  "Architecture": "from-purple-500 to-pink-500",
  "Engineering": "from-amber-500 to-orange-500",
  "Survey": "from-green-500 to-emerald-500",
  "Project Management": "from-rose-500 to-red-500",
};

const extractYear = (duration: string): string => {
  const match = duration.match(/\b(20\d{2})\b/);
  return match ? match[1] : duration;
};

export default function ProjectsPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedType, setSelectedType] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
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

  const types = ["All", ...Array.from(new Set(projectsData.map((p) => p.type)))];
  const statuses = ["All", "Completed", "Ongoing"];

  const filteredProjects = projectsData.filter((project) => {
    const typeMatch = selectedType === "All" || project.type === selectedType;
    const statusMatch = selectedStatus === "All" || project.status === selectedStatus;
    return typeMatch && statusMatch;
  });

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-primary/5 via-background to-background overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <Briefcase className="w-4 h-4" />
              <span>Portfolio</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary mb-6">
              Our Projects
            </h1>
            <p className="mx-auto max-w-3xl text-lg sm:text-xl text-muted-foreground mb-8">
              Transforming visions into reality across Pakistan
            </p>

            {/* Filter Pills */}
            <div className="flex flex-col gap-6 items-center max-w-4xl mx-auto">
              {/* Type Filter */}
              <div className="w-full">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Filter by Type</span>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {types.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        selectedType === type
                          ? "bg-primary text-white shadow-lg scale-105"
                          : "bg-card text-muted-foreground hover:bg-primary/10 hover:text-primary border border-border/50"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status Filter */}
              <div className="w-full">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Filter by Status</span>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {statuses.map((status) => (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        selectedStatus === status
                          ? "bg-accent text-white shadow-lg scale-105"
                          : "bg-card text-muted-foreground hover:bg-accent/10 hover:text-accent border border-border/50"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section ref={sectionRef} className="py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Briefcase className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">No projects found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <p className="text-muted-foreground">
                  Showing <span className="font-semibold text-primary">{filteredProjects.length}</span> project{filteredProjects.length !== 1 ? 's' : ''}
                </p>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, index) => {
                  const gradient = typeGradients[project.type] || "from-gray-500 to-gray-600";
                  const projectHref = project.hasDetailPage ? `/projects/${project.id}` : "#";
                  const imageUrl = project.images?.[0] || "/images/placeholder-project.jpg";
                  const year = extractYear(project.duration);

                  return (
                    <Link
                      key={project.id}
                      href={projectHref}
                      className={`group relative overflow-hidden rounded-3xl bg-card border border-border/50 transition-all duration-200 hover:scale-105 hover:shadow-2xl ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      } ${!project.hasDetailPage ? 'pointer-events-none' : ''}`}
                      style={{ transitionDelay: `${index * 30}ms` }}
                    >
                      {/* Image Section */}
                      {project.images && project.images.length > 0 ? (
                        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                          <Image
                            src={imageUrl}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-200 group-hover:scale-110"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-200`} />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200" />
                        </div>
                      ) : (
                        <div className={`relative h-64 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                          <Briefcase className="h-16 w-16 text-white/50" />
                        </div>
                      )}

                      {/* Content */}
                      <div className="p-6">
                        {/* Badges */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${gradient} text-white`}>
                            {project.type}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            project.status === "Completed"
                              ? "bg-green-500/10 text-green-600"
                              : "bg-blue-500/10 text-blue-600"
                          }`}>
                            {project.status}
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

                        {/* Client */}
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-accent" />
                          <span className="text-muted-foreground">
                            <span className="font-medium text-primary">Client:</span> {project.client}
                          </span>
                        </div>
                      </div>

                      {/* Decorative element */}
                      <div className={`absolute -bottom-20 -right-20 w-48 h-48 bg-gradient-to-br ${gradient} opacity-0 rounded-full blur-3xl group-hover:opacity-20 transition-opacity duration-200`} />
                    </Link>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      <BackToTop />
    </main>
  );
}
