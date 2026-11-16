import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { ResponsiveImage } from '@/components/ui/responsive-image';
import projectsData from '@/data/projects.json';
import { Project } from '@/data/types';

const categories = [
  { name: 'All', slug: 'all' },
  { name: 'Houses', slug: 'houses' },
  { name: 'Offices', slug: 'offices' },
  { name: 'Apartments & Housing', slug: 'apartments' },
  { name: 'Master Plans', slug: 'masterplans' }
];

const Works = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const allProjects = projectsData as Project[];

  const filteredProjects = selectedCategory === 'all'
    ? allProjects
    : allProjects.filter(p => p.categorySlug === selectedCategory);

  return (
    <Layout>
      <section className="pt-8 md:pt-12 pb-24">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-4">
              Selected Works
            </h1>
            <p className="text-arch-medium max-w-2xl font-light">
              An architectural monograph of bespoke residences, contemporary workspaces, group housing, and ecological master plans crafted across Telangana.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-12 border-b border-arch-lines/15 pb-6">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 text-xs uppercase tracking-wider rounded-none transition-all duration-300 ${
                    isActive
                      ? 'bg-arch-dark text-white font-medium shadow-sm'
                      : 'bg-transparent text-arch-medium hover:text-arch-dark hover:bg-arch-lines/10'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Projects Monograph Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const canonicalUrl = `/works/${project.categorySlug}/${project.id}`;
              return (
                <Link
                  key={project.id}
                  to={canonicalUrl}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-arch-lines/10 mb-4">
                    {/* Grayscale hover rule: Grayscale by default, reveals color on hover */}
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

          {filteredProjects.length === 0 && (
            <div className="py-20 text-center text-arch-medium">
              No projects found in this category.
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Works;
