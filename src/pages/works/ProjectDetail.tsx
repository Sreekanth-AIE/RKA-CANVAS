import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { projects } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import Lightbox from '@/components/Lightbox';
import ResponsiveImage from '@/components/ResponsiveImage';
import { isPlaceholder } from '@/lib/placeholder';
import NotFound from '@/pages/NotFound';

const ProjectDetail = () => {
  const { id } = useParams();
  const [openPhoto, setOpenPhoto] = useState<number | null>(null);
  const project = projects.find(p => p.id === id);

  if (!project) return <NotFound />;

  const [cover, ...gallery] = project.photos;
  const categoryUrl = `/works/${project.category.slug}`;
  const facts = [
    { label: 'Location', value: project.location },
    { label: 'Client', value: project.client },
    { label: 'Scope', value: project.scope },
    { label: 'Status', value: isPlaceholder(project.year) ? project.status : `${project.status} (${project.year})` },
  ];

  return (
    <Layout>
      <article className="pt-8 md:pt-12 pb-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-arch-medium mb-8">
            <Link to="/works" className="hover:text-arch-dark transition-colors">Works</Link>
            <span>/</span>
            <Link to={categoryUrl} className="hover:text-arch-dark transition-colors">{project.category.label}</Link>
            <span>/</span>
            <span className="text-arch-dark font-medium truncate">{project.title}</span>
          </div>

          <header className="mb-12">
            <h1 className="text-3xl md:text-5xl font-light text-arch-dark tracking-tight mb-8">{project.title}</h1>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-arch-lines/20 text-sm">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <span className="block text-xs uppercase tracking-wider text-arch-medium mb-1">{label}</span>
                  <span className="font-normal text-arch-dark">{value}</span>
                </div>
              ))}
            </div>
          </header>

          <section className="mb-16">
            <button
              type="button"
              onClick={() => setOpenPhoto(0)}
              className="relative block w-full aspect-[16/10] md:aspect-[16/9] overflow-hidden bg-arch-lines/10 group"
            >
              <ResponsiveImage
                src={cover.src}
                alt={project.title}
                priority
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <span className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-3 py-1.5 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Click to Expand
              </span>
            </button>
          </section>

          <section className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <h2 className="text-xs uppercase tracking-widest text-arch-medium">Design Intent</h2>
            <div className="md:col-span-2 space-y-4">
              {project.body.map(paragraph => (
                <p key={paragraph} className="text-base md:text-lg text-arch-dark/90 leading-relaxed font-light">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {/* Gallery photos are always in full colour. */}
          {gallery.length > 0 && (
            <section className="mb-20">
              <h2 className="text-xs uppercase tracking-widest text-arch-medium mb-8">Visual Monograph</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {gallery.map((photo, i) => {
                  const isPortrait = photo.width / photo.height < 0.85;
                  return (
                    <button
                      type="button"
                      key={photo.src}
                      onClick={() => setOpenPhoto(i + 1)}
                      className={`relative block w-full overflow-hidden bg-arch-lines/10 group ${
                        isPortrait ? 'aspect-[3/4]' : 'md:col-span-2 aspect-[16/10]'
                      }`}
                    >
                      <ResponsiveImage
                        src={photo.src}
                        alt={`${project.title} - Photo ${i + 2}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                      />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          <div className="pt-12 border-t border-arch-lines/20 flex justify-between items-center">
            <Link
              to={categoryUrl}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-arch-medium hover:text-arch-dark transition-colors"
            >
              <ArrowLeft size={16} /> Back to {project.category.label}
            </Link>
            <Link
              to="/works"
              className="text-sm uppercase tracking-wider text-arch-medium hover:text-arch-dark transition-colors"
            >
              All Works
            </Link>
          </div>
        </div>
      </article>

      {openPhoto !== null && (
        <Lightbox project={project} index={openPhoto} onChange={setOpenPhoto} onClose={() => setOpenPhoto(null)} />
      )}
    </Layout>
  );
};

export default ProjectDetail;
