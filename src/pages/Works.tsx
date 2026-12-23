import { useState } from 'react';
import { categories, projects, works } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import ProjectCard from '@/components/ProjectCard';

const filters = [{ slug: 'all', label: 'Works' }, ...categories];

const Works = () => {
  const [selected, setSelected] = useState('all');
  const shown = selected === 'all' ? projects : projects.filter(p => p.category.slug === selected);

  return (
    <Layout>
      <section className="pt-8 md:pt-12 pb-24">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-4">{works.heading}</h1>
            <p className="text-arch-medium max-w-2xl font-light">{works.body[0]}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-12 border-b border-arch-lines/15 pb-6">
            {filters.map(({ slug, label }) => (
              <button
                key={slug}
                onClick={() => setSelected(slug)}
                aria-pressed={selected === slug}
                className={`px-4 py-2 text-xs uppercase tracking-wider rounded-none transition-all duration-300 ${
                  selected === slug
                    ? 'bg-arch-dark text-white dark:text-arch-background font-medium shadow-sm'
                    : 'bg-transparent text-arch-medium hover:text-arch-dark hover:bg-arch-lines/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shown.map(project => (
              <ProjectCard key={project.id} project={project} badge={project.category.label} detail={project.type} />
            ))}
          </div>

          {shown.length === 0 && (
            <div className="py-20 text-center text-arch-medium">No projects found in this category.</div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Works;
