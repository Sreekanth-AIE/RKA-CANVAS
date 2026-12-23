import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { home, projects, site } from 'virtual:content';
import HomeCarousel from '@/components/home/HomeCarousel';
import Layout from '@/components/layout/Layout';
import ProjectCard from '@/components/ProjectCard';

const Home = () => (
  <Layout>
    <HomeCarousel />

    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 border-b border-arch-lines/15 pb-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-arch-medium block mb-1">Monograph Highlights</span>
            <h2 className="text-3xl md:text-4xl font-light text-arch-dark tracking-tight">Featured Projects</h2>
          </div>
          <Link
            to="/works"
            className="mt-4 md:mt-0 flex items-center gap-2 text-xs uppercase tracking-widest text-arch-medium hover:text-arch-dark group"
          >
            View all {projects.length} projects
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.filter(p => p.featured).map(project => (
            <ProjectCard key={project.id} project={project} badge={project.category.label} detail={project.type} />
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 bg-arch-dark text-white dark:text-arch-background">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <span className="text-xs uppercase tracking-widest text-white/60 dark:text-arch-background/60 block mb-3 font-mono">
          Architectural Philosophy
        </span>
        <h2 className="text-3xl md:text-4xl font-light mb-8 tracking-tight">{home.approach_heading}</h2>
        <div className="space-y-4 text-base md:text-lg text-white/80 dark:text-arch-background/80 font-light leading-relaxed">
          {home.body.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest border-b border-white/40 pb-1 hover:border-white dark:border-arch-background/40 dark:hover:border-arch-background transition-colors"
          >
            Read About {site.name} <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Home;
