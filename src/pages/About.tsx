import React from 'react';
import Layout from '@/components/layout/Layout';
import { ResponsiveImage } from '@/components/ui/responsive-image';
import aboutData from '@/data/about.json';
import { AboutData } from '@/data/types';

// Fallback showcase architectural images from completed commissions
const fallbackImages: Record<string, string> = {
  Vision: '/projects/prana/picture-1.webp',
  Process: '/projects/stonecraft-experience-centre/picture-1.webp',
  Commitment: '/projects/kse-farm-house/picture-1.webp'
};

const About = () => {
  const data = aboutData as AboutData;
  const sections = data.sections || [];

  const visionSec = sections.find(s => s.sectionName.toLowerCase() === 'vision');
  const processSec = sections.find(s => s.sectionName.toLowerCase() === 'process');
  const commitmentSec = sections.find(s => s.sectionName.toLowerCase() === 'commitment');

  return (
    <Layout>
      <section className="pt-8 md:pt-12 pb-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <header className="mb-16">
            <span className="text-xs uppercase tracking-widest text-arch-medium block mb-2 font-mono">
              The Practice
            </span>
            <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-4">
              About Ravi Kumbham Architects
            </h1>
            <p className="text-arch-medium text-lg font-light max-w-2xl">
              An architectural atelier and master planning practice crafting contextual, enduring environments across Telangana.
            </p>
          </header>

          {/* Vision Section */}
          {visionSec && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20 pb-16 border-b border-arch-lines/15">
              <div>
                <span className="text-xs uppercase tracking-widest text-arch-medium block mb-2 font-mono">01 / Philosophy</span>
                <h2 className="text-2xl md:text-3xl font-light mb-6 text-arch-dark">
                  {visionSec.title}
                </h2>
                <p className="text-arch-dark/80 font-light leading-relaxed text-base md:text-lg">
                  {visionSec.paragraph}
                </p>
              </div>
              <div className="aspect-[4/3] bg-arch-lines/10 overflow-hidden relative">
                <ResponsiveImage
                  src={visionSec.image.startsWith('/') ? visionSec.image : fallbackImages.Vision}
                  alt={visionSec.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Process Section */}
          {processSec && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20 pb-16 border-b border-arch-lines/15">
              <div className="order-2 md:order-1 aspect-[4/3] bg-arch-lines/10 overflow-hidden relative">
                <ResponsiveImage
                  src={processSec.image.startsWith('/') ? processSec.image : fallbackImages.Process}
                  alt={processSec.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 md:order-2">
                <span className="text-xs uppercase tracking-widest text-arch-medium block mb-2 font-mono">02 / Methodology</span>
                <h2 className="text-2xl md:text-3xl font-light mb-6 text-arch-dark">
                  {processSec.title}
                </h2>
                <p className="text-arch-dark/80 font-light leading-relaxed text-base md:text-lg">
                  {processSec.paragraph}
                </p>
              </div>
            </div>
          )}

          {/* Commitment Section */}
          {commitmentSec && (
            <div className="max-w-3xl mx-auto text-center py-10">
              <span className="text-xs uppercase tracking-widest text-arch-medium block mb-2 font-mono">03 / Integrity</span>
              <h2 className="text-2xl md:text-3xl font-light mb-6 text-arch-dark">
                {commitmentSec.title}
              </h2>
              <p className="text-arch-dark/80 font-light leading-relaxed text-base md:text-lg">
                {commitmentSec.paragraph}
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default About;
