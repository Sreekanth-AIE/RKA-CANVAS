import { useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import { projects } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import Lightbox from '@/components/Lightbox';
import ResponsiveImage from '@/components/ResponsiveImage';
import { photoRows, rowShape } from '@/lib/photo-rows';
import { isPlaceholder } from '@/lib/placeholder';
import NotFound from '@/pages/NotFound';

const ProjectDetail = () => {
  const { id } = useParams();
  const [openPhoto, setOpenPhoto] = useState<number | null>(null);
  const project = projects.find(p => p.id === id);

  if (!project) return <NotFound />;

  const [cover, ...gallery] = project.photos;
  const coverShape = cover.width / cover.height;
  const coverIsWide = coverShape >= 1.3;
  const [sentence, ...text] = project.body;
  const categoryUrl = `/works/${project.category.slug}`;
  const facts = [
    { label: 'Client', value: project.client },
    { label: 'Scope', value: project.scope },
    { label: 'Status', value: isPlaceholder(project.year) ? project.status : `${project.status} (${project.year})` },
  ];

  const coverButton = (
    <button
      type="button"
      onClick={() => setOpenPhoto(0)}
      className={`relative block shrink-0 bg-arch-lines/10 group ${coverIsWide ? 'w-full max-h-[78vh]' : 'w-full md:w-[min(50%,calc(82vh*var(--shape)))]'}`}
      style={{ aspectRatio: coverShape, '--shape': coverShape } as CSSProperties}
    >
      {/* When the screen is too low for the whole photo, more of the ground is cut than of the roof. */}
      <ResponsiveImage
        src={cover.src}
        alt={cover.alt}
        priority
        sizes={coverIsWide ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
        className="absolute inset-0 w-full h-full object-cover object-[50%_30%]"
      />
      <span className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-3 py-1.5 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
        View larger
      </span>
    </button>
  );

  return (
    <Layout>
      <article className="pb-24">
        {coverIsWide && coverButton}

        <div className="container mx-auto px-4">
          <header className={`pt-8 md:pt-10 pb-12 md:pb-14 ${coverIsWide ? '' : 'flex flex-col md:flex-row md:items-start justify-between gap-10 md:gap-16'}`}>
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-arch-medium mb-6">
                <Link to="/works" className="hover:text-arch-dark transition-colors">Works</Link>
                <span>/</span>
                <Link to={categoryUrl} className="hover:text-arch-dark transition-colors">{project.category.label}</Link>
              </div>
              <h1 className="text-3xl md:text-5xl font-light text-arch-dark tracking-tight">{project.title}</h1>
              <p className="text-arch-medium mt-3">{project.type}, {project.location}</p>
              <p className="text-lg md:text-xl font-light text-arch-dark leading-relaxed mt-5">{sentence}</p>

              <details className="group mt-7">
                <summary className="inline-flex items-center gap-3 px-5 py-2.5 border border-arch-dark/40 hover:border-arch-dark cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  About this project
                  <Plus size={16} className="group-open:hidden" />
                  <Minus size={16} className="hidden group-open:block" />
                </summary>
                <div className="pt-6 space-y-4 text-base md:text-lg font-light text-arch-dark/90 leading-relaxed">
                  {text.map(paragraph => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-3 text-sm">
                    {facts.map(({ label, value }) => (
                      <div key={label}>
                        <dt className="text-arch-medium">{label}</dt>
                        <dd className="font-normal text-arch-dark">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </details>
            </div>
            {!coverIsWide && coverButton}
          </header>

          {/* Photos in a row share one height, so each keeps its own shape. On phones there is one photo per row. */}
          <section aria-label="Photos" className="space-y-3 md:space-y-4 mb-20">
            {photoRows(gallery).map(row => {
              const shape = rowShape(row);
              return (
                <div
                  key={row[0].src}
                  className="flex flex-col md:flex-row gap-3 md:gap-4 mx-auto"
                  style={{ maxWidth: shape < 1.6 ? `calc(85vh * ${shape})` : undefined }}
                >
                  {row.map(photo => {
                    const ratio = photo.width / photo.height;
                    return (
                      <button
                        type="button"
                        key={photo.src}
                        onClick={() => setOpenPhoto(project.photos.indexOf(photo))}
                        className="block min-w-0 bg-arch-lines/10 md:basis-0"
                        style={{ flexGrow: ratio, aspectRatio: ratio }}
                      >
                        <ResponsiveImage
                          src={photo.src}
                          alt={photo.alt}
                          sizes={`(max-width: 768px) 100vw, ${Math.ceil((ratio / shape) * 100)}vw`}
                          className="w-full h-full"
                        />
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </section>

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
              Works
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
