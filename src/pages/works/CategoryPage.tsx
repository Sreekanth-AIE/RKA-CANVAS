import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { ResponsiveImage } from '@/components/ui/responsive-image';
import NotFound from '@/pages/NotFound';
import projectsData from '@/data/projects.json';
import categoriesData from '@/data/categories.json';
import { Category, Project } from '@/data/types';

// One page for every category (/works/:categorySlug). Categories come from the Excel "Categories" sheet.
const CategoryPage = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = (categoriesData as Category[]).find(c => c.slug === categorySlug);

  if (!category) return <NotFound />;

  const projects = (projectsData as Project[]).filter(p => p.categorySlug === category.slug);

  return (
    <Layout>
      <section className="pt-8 md:pt-12 pb-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-arch-medium mb-8">
            <Link to="/works" className="hover:text-arch-dark">Works</Link>
            <span>/</span>
            <span className="text-arch-dark font-medium">{category.label}</span>
          </div>

          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-4">
              {category.heading}
            </h1>
            {category.intro && (
              <p className="text-arch-medium max-w-2xl font-light">{category.intro}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-arch-lines/10 mb-4">
                  <ResponsiveImage
                    src={project.heroImage}
                    fallbackSrc={project.heroImageFallback}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-103 transition-all duration-500 ease-out"
                  />
                  {project.subcategory && (
                    <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm text-[10px] uppercase tracking-widest px-2 py-1 text-arch-dark">
                      {project.subcategory}
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-baseline gap-2">
                    <h3 className="text-lg font-light text-arch-dark group-hover:underline underline-offset-4 tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex justify-between text-xs text-arch-medium">
                    <span>{project.location}</span>
                    <span>{project.client}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {projects.length === 0 && (
            <p className="text-arch-medium font-light">Projects in this category will be added soon.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default CategoryPage;
