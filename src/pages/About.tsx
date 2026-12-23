import { User } from 'lucide-react';
import { about } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/PageHeader';
import ResponsiveImage from '@/components/ResponsiveImage';
import { isPlaceholder } from '@/lib/placeholder';

const About = () => (
  <Layout>
    <section className="pt-8 md:pt-12 pb-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <PageHeader kicker={about.kicker} heading={about.heading} intro={[about.tagline, about.disciplines]} />

        {about.sections.map((section, i) => {
          const photoFirst = i % 2 === 1;
          return (
            <div
              key={section.title}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20 pb-16 border-b border-arch-lines/15"
            >
              <div className={photoFirst ? 'md:order-2' : ''}>
                <span className="text-xs uppercase tracking-widest text-arch-medium block mb-2 font-mono">
                  {String(i + 1).padStart(2, '0')} / {section.kicker}
                </span>
                <h2 className="text-2xl md:text-3xl font-light mb-6 text-arch-dark">{section.title}</h2>
                <p className="text-arch-dark/80 font-light leading-relaxed text-base md:text-lg">{section.text}</p>
              </div>
              <div className="aspect-[4/3] bg-arch-lines/10 overflow-hidden relative flex items-center justify-center">
                {isPlaceholder(section.photo) ? (
                  <User size={48} strokeWidth={1} className="text-arch-lines" />
                ) : (
                  <ResponsiveImage src={section.photo} alt={section.title} className="w-full h-full object-cover" />
                )}
              </div>
            </div>
          );
        })}

        <blockquote className="max-w-3xl mx-auto text-center py-10 text-2xl md:text-3xl font-light text-arch-dark tracking-tight">
          {about.quote}
        </blockquote>
      </div>
    </section>
  </Layout>
);

export default About;
