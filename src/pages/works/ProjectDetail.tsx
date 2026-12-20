import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { ResponsiveImage } from '@/components/ui/responsive-image';
import { assetUrl } from '@/lib/asset-url';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import projectsData from '@/data/projects.json';
import { Project, ProjectImage } from '@/data/types';

export const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Find project by ID
  const project = (projectsData as Project[]).find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (activeLightboxIndex === null || !project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) => 
          prev !== null ? (prev + 1) % project.images.length : null
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) => 
          prev !== null ? (prev - 1 + project.images.length) % project.images.length : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, project]);

  if (!project) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-3xl font-light mb-4">Project Not Found</h1>
          <p className="text-arch-medium mb-8">The requested architectural project could not be found.</p>
          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-arch-dark hover:underline"
          >
            <ArrowLeft size={16} /> Back to Works
          </Link>
        </div>
      </Layout>
    );
  }

  const categoryBackUrl = `/works/${project.categorySlug}`;

  return (
    <Layout>
      <article className="pt-8 md:pt-12 pb-24">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-arch-medium mb-8">
            <Link to="/works" className="hover:text-arch-dark transition-colors">
              Works
            </Link>
            <span>/</span>
            <Link to={categoryBackUrl} className="hover:text-arch-dark transition-colors">
              {project.category}
            </Link>
            <span>/</span>
            <span className="text-arch-dark font-medium truncate">{project.title}</span>
          </div>

          {/* Project Title & Metadata Header */}
          <header className="mb-12">
            <h1 className="text-3xl md:text-5xl font-light text-arch-dark tracking-tight mb-8">
              {project.title}
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-arch-lines/20 text-sm">
              <div>
                <span className="block text-xs uppercase tracking-wider text-arch-medium mb-1">Location</span>
                <span className="font-normal text-arch-dark">{project.location}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-arch-medium mb-1">Client</span>
                <span className="font-normal text-arch-dark">{project.client}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-arch-medium mb-1">Scope</span>
                <span className="font-normal text-arch-dark">{project.scope}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-arch-medium mb-1">Status</span>
                <span className="font-normal text-arch-dark">
                  {project.status} {project.year && project.year !== '[e.g. 2022]' && `(${project.year})`}
                </span>
              </div>
            </div>
          </header>

          {/* Hero Showcase Image */}
          <section className="mb-16">
            <div
              className="relative w-full aspect-[16/10] md:aspect-[16/9] overflow-hidden bg-arch-lines/10 cursor-pointer group"
              onClick={() => setActiveLightboxIndex(0)}
            >
              <ResponsiveImage
                src={project.heroImage}
                fallbackSrc={project.heroImageFallback}
                alt={project.title}
                priority={true}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-3 py-1.5 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Click to Expand
              </div>
            </div>
          </section>

          {/* Project Narrative */}
          <section className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1">
              <h2 className="text-xs uppercase tracking-widest text-arch-medium">Design Intent</h2>
            </div>
            <div className="md:col-span-2">
              <p className="text-base md:text-lg text-arch-dark/90 leading-relaxed font-light">
                {project.description}
              </p>
            </div>
          </section>

          {/* Editorial Image Gallery (Strict Rule: Full Color Immediately, NO Grayscale) */}
          {project.images && project.images.length > 1 && (
            <section className="mb-20">
              <h2 className="text-xs uppercase tracking-widest text-arch-medium mb-8">Visual Monograph</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {project.images.slice(1).map((img, idx) => {
                  const originalIndex = idx + 1;
                  const isPortrait = img.orientation === 'portrait';
                  return (
                    <div
                      key={img.src}
                      onClick={() => setActiveLightboxIndex(originalIndex)}
                      className={`relative overflow-hidden bg-arch-lines/10 cursor-pointer group ${
                        isPortrait ? 'col-span-1 aspect-[3/4]' : 'col-span-1 md:col-span-2 aspect-[16/10]'
                      }`}
                    >
                      <ResponsiveImage
                        src={img.src}
                        fallbackSrc={img.fallback}
                        alt={`${project.title} - Photo ${originalIndex + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Back Navigation Bar */}
          <div className="pt-12 border-t border-arch-lines/20 flex justify-between items-center">
            <Link
              to={categoryBackUrl}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-arch-medium hover:text-arch-dark transition-colors"
            >
              <ArrowLeft size={16} /> Back to {project.category}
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

      {/* Fullscreen Lightbox Modal */}
      {activeLightboxIndex !== null && project.images.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 md:p-8 animate-fade-in select-none"
        >
          {/* Top Bar: Counter & Close */}
          <div className="flex justify-between items-center text-white/80 z-10">
            <span className="text-xs uppercase tracking-widest">
              Photo {activeLightboxIndex + 1} of {project.images.length}
            </span>
            <button
              onClick={() => setActiveLightboxIndex(null)}
              className="p-2 text-white/80 hover:text-white transition-colors"
              aria-label="Close Lightbox"
            >
              <X size={26} />
            </button>
          </div>

          {/* Main Uncropped Image View */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden my-4">
            <img
              src={assetUrl(project.images[activeLightboxIndex].src)}
              alt={`${project.title} - Preview`}
              className="max-h-[82vh] max-w-[92vw] object-contain transition-opacity duration-300"
            />

            {/* Previous Arrow */}
            {project.images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveLightboxIndex((prev) =>
                    prev !== null ? (prev - 1 + project.images.length) % project.images.length : null
                  );
                }}
                className="absolute left-2 md:left-6 p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 rounded-full transition-colors"
                aria-label="Previous Photo"
              >
                <ChevronLeft size={28} />
              </button>
            )}

            {/* Next Arrow */}
            {project.images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveLightboxIndex((prev) =>
                    prev !== null ? (prev + 1) % project.images.length : null
                  );
                }}
                className="absolute right-2 md:right-6 p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 rounded-full transition-colors"
                aria-label="Next Photo"
              >
                <ChevronRight size={28} />
              </button>
            )}
          </div>

          {/* Bottom Caption Bar */}
          <div className="text-center text-white/60 text-xs">
            {project.title} — {project.location}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ProjectDetail;
