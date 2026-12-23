import { User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { about } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import ResponsiveImage from '@/components/ResponsiveImage';
import { isPlaceholder } from '@/lib/placeholder';

const About = () => (
  <Layout>
    {/* On every screen the card sits on the water of the pool, so the house stays in view. */}
    <section className="relative h-[78svh] md:h-[calc(100svh-4rem)] min-h-[520px] max-h-[1000px]">
      <ResponsiveImage
        src={about.photo}
        alt=""
        priority
        sizes="100vw"
        className="w-full h-full object-cover object-[38%_50%] md:object-[50%_62%]"
      />
      <div className="absolute inset-x-0 bottom-4 md:bottom-10">
        <div className="container mx-auto px-4">
          <h1 className="bg-arch-background text-arch-dark max-w-lg px-6 py-6 md:px-9 md:py-8 text-3xl md:text-[2.6rem] leading-[1.15] font-light tracking-tight">
            {about.heading}
          </h1>
        </div>
      </div>
    </section>

    <div className="container mx-auto px-4 max-w-5xl pb-24">
      {about.sections.map((section, i) => (
        <section key={section.title} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center pt-14 md:pt-20">
          <div className={i % 2 === 1 ? 'md:order-2' : ''}>
            <h2 className="text-3xl md:text-4xl font-light mb-4 text-arch-dark tracking-tight">{section.title}</h2>
            <p className="text-arch-dark/80 font-light leading-relaxed text-base md:text-lg">{section.text}</p>
          </div>
          <div className="aspect-[4/3] bg-arch-lines/10 overflow-hidden flex items-center justify-center">
            {isPlaceholder(section.photo) ? (
              <User size={48} strokeWidth={1} className="text-arch-lines" />
            ) : (
              <ResponsiveImage src={section.photo} alt="" className="w-full h-full object-cover" />
            )}
          </div>
        </section>
      ))}

      <blockquote className="max-w-3xl mx-auto text-center py-20 md:py-28 text-2xl md:text-3xl font-light text-arch-dark tracking-tight">
        {about.quote}
      </blockquote>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 pt-14 border-t border-arch-lines/20">
        <h2 className="text-3xl md:text-4xl font-light text-arch-dark tracking-tight">{about.team_heading}</h2>
        <div>
          <p className="text-arch-dark/80 font-light leading-relaxed text-base md:text-lg mb-6">{about.team_text}</p>
          <Link to="/team" className="inline-block text-xs uppercase tracking-widest border-b border-arch-dark/40 hover:border-arch-dark pb-1">
            Meet the team
          </Link>
        </div>
      </section>
    </div>
  </Layout>
);

export default About;
