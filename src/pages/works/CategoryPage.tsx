import { Link, useParams } from 'react-router-dom';
import { categories, projects } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import ProjectCard from '@/components/ProjectCard';
import ProjectShowcase from '@/components/ProjectShowcase';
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

          <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 mb-16">
            <h1 className="lg:col-span-5 text-4xl md:text-5xl font-light text-arch-dark tracking-tight">{category.label}</h1>
            <div className="lg:col-span-7 max-w-2xl space-y-6">
              <p className="text-lg md:text-xl font-light text-arch-dark leading-relaxed">{category.intro}</p>
              {category.questions.map(({ question, answer }) => (
                <div key={question}>
                  <h2 className="text-lg font-normal text-arch-dark mb-1">{question}</h2>
                  <p className="font-light text-arch-medium leading-relaxed">{answer}</p>
                </div>
              ))}
            </div>
          </header>

          {shown.length < 3 ? (
            <div className="space-y-16">
              {shown.map(project => (
                <ProjectShowcase key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {shown.map(project => (
                <ProjectCard key={project.id} project={project} badge={project.type} detail={project.client} />
              ))}
            </div>
          )}

          {shown.length === 0 && (
            <p className="text-arch-medium font-light">Projects in this category will be added soon.</p>
          )}

          <nav aria-label="Other kinds of work" className="mt-20 pt-8 border-t border-arch-lines/20 flex flex-col sm:flex-row sm:flex-wrap gap-x-10 gap-y-4 text-xl font-light">
            {categories.filter(c => c !== category).map(c => (
              <Link key={c.slug} to={`/works/${c.slug}`} className="hover:underline underline-offset-4">
                {c.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </Layout>
  );
};

export default CategoryPage;
