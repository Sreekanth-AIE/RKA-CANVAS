import { User } from 'lucide-react';
import { team } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/PageHeader';
import ResponsiveImage from '@/components/ResponsiveImage';
import { isPlaceholder, withoutBrackets } from '@/lib/placeholder';

const Team = () => (
  <Layout>
    <section className="pt-8 md:pt-12 pb-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <PageHeader kicker={team.kicker} heading={team.heading} intro={team.body} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.members.map(member => (
            <div key={member.name} className="group border-b border-arch-lines/15 pb-8">
              <div className="relative aspect-[3/4] bg-arch-lines/10 overflow-hidden mb-6 flex items-center justify-center">
                {isPlaceholder(member.photo) ? (
                  <div className="flex flex-col items-center justify-center text-arch-medium p-6 text-center">
                    <User size={48} strokeWidth={1} className="mb-2 text-arch-lines" />
                    <span className="text-xs uppercase tracking-widest font-mono text-arch-medium/70">{member.role}</span>
                  </div>
                ) : (
                  <ResponsiveImage
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                )}
              </div>

              <h3 className="text-xl font-light text-arch-dark tracking-tight mb-1">{withoutBrackets(member.name)}</h3>
              <p className="text-xs uppercase tracking-wider text-arch-medium mb-4 font-mono">{member.role}</p>
              <p className="text-sm text-arch-dark/70 font-light leading-relaxed">{withoutBrackets(member.bio)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Team;
