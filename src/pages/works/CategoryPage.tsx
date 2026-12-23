import { Link, useParams } from 'react-router-dom';
import { categories, projects } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import ProjectCard from '@/components/ProjectCard';
import NotFound from '@/pages/NotFound';

// One page for every category in content/categories.md (/works/<slug>).
const CategoryPage = () => {
  const { categorySlug } = useParams();
  const category = categories.find(c => c.slug === categorySlug);

  if (!category) return <NotFound />;

  const shown = projects.filter(p => p.category.slug === category.slug);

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
            <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-4">{category.heading}</h1>
            <p className="text-arch-medium max-w-2xl font-light">{category.intro}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shown.map(project => (
              <ProjectCard key={project.id} project={project} badge={project.type} detail={project.client} />
            ))}
          </div>

          {shown.length === 0 && (
            <p className="text-arch-medium font-light">Projects in this category will be added soon.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default CategoryPage;
