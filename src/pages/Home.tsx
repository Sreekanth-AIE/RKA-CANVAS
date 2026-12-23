import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import HomeCarousel from '@/components/home/HomeCarousel';
import { ResponsiveImage } from '@/components/ui/responsive-image';
import { ArrowRight } from 'lucide-react';
import projectsData from '@/data/projects.json';
import homeData from '@/data/home.json';
import { Project } from '@/data/types';

const Home = () => {
  const featuredProjects = (projectsData as Project[]).filter(p => p.featured);
  const approach = homeData.approach || {
    title: "Architecture of Restraint and Context",
    paragraphs: [
      "At Ravi Kumbham Architects, architecture is not an imposition on nature; it is a sensitive dialogue with landscape, light, and material honesty.",
      "From expansive lakefront residences to dense ecological master plans, our work synthesizes contemporary spatial rigor with regional vernacular craftsmanship."
    ]
  };

  return (
    <Layout>
      {/* Hero Carousel */}
      <HomeCarousel />

      {/* Featured Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 border-b border-arch-lines/15 pb-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-arch-medium block mb-1">
                Monograph Highlights
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-arch-dark tracking-tight">
                Featured Projects
              </h2>
            </div>
            <Link 
              to="/works" 
              className="mt-4 md:mt-0 flex items-center gap-2 text-xs uppercase tracking-widest text-arch-medium hover:text-arch-dark group"
            >
              View all {(projectsData as Project[]).length} projects 
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => {
              const canonicalUrl = `/projects/${project.id}`;
              return (
                <Link
                  key={project.id}
                  to={canonicalUrl}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-arch-lines/10 mb-4">
                    {/* Grayscale hover rule: Grayscale by default, color on hover */}
                    <ResponsiveImage
                      src={project.heroImage}
                      fallbackSrc={project.heroImageFallback}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-103 transition-all duration-500 ease-out"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm text-[10px] uppercase tracking-widest px-2 py-1 text-arch-dark">
                      {project.category}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="text-lg font-light text-arch-dark group-hover:underline underline-offset-4 tracking-tight">
                        {project.title}
                      </h3>
                      {project.year && project.year !== '[e.g. 2022]' && (
                        <span className="text-xs text-arch-medium font-mono">
                          {project.year}
                        </span>
                      )}
                    </div>
                    <div className="flex justify-between text-xs text-arch-medium">
                      <span>{project.location}</span>
                      <span>{project.subcategory || project.scope}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach / Philosophy */}
      <section className="py-20 bg-arch-dark text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="text-xs uppercase tracking-widest text-white/60 block mb-3 font-mono">
            Architectural Philosophy
          </span>
          <h2 className="text-3xl md:text-4xl font-light mb-8 tracking-tight">
            {approach.title}
          </h2>
          <div className="space-y-4 text-base md:text-lg text-white/80 font-light leading-relaxed">
            {approach.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-10">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white border-b border-white/40 pb-1 hover:border-white transition-colors"
            >
              Read About Ravi Kumbham Architects <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
