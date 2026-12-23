import React from 'react';
import Layout from '@/components/layout/Layout';
import { assetUrl } from '@/lib/asset-url';
import teamData from '@/data/team.json';
import { TeamData } from '@/data/types';
import { User } from 'lucide-react';

const Team = () => {
  const data = teamData as TeamData;
  const members = data.members || [];

  return (
    <Layout>
      <section className="pt-8 md:pt-12 pb-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <header className="mb-16">
            <span className="text-xs uppercase tracking-widest text-arch-medium block mb-2 font-mono">
              The Atelier
            </span>
            <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-4">
              Our Team
            </h1>
            <p className="text-arch-medium text-lg font-light max-w-2xl leading-relaxed">
              Ravi Kumbham Architects brings together architects, master planners, and ecological designers dedicated to shaping the built environment with spatial rigor and environmental consciousness.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {members.map((member, idx) => {
              const isPlaceholderImage = !member.image || member.image.startsWith('[');
              return (
                <div key={idx} className="group border-b border-arch-lines/15 pb-8">
                  <div className="relative aspect-[3/4] bg-arch-lines/10 overflow-hidden mb-6 flex items-center justify-center">
                    {!isPlaceholderImage ? (
                      <img 
                        src={assetUrl(member.image)} 
                        alt={member.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-arch-medium p-6 text-center">
                        <User size={48} strokeWidth={1} className="mb-2 text-arch-lines" />
                        <span className="text-xs uppercase tracking-widest font-mono text-arch-medium/70">
                          {member.role}
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-light text-arch-dark tracking-tight mb-1">
                    {member.name.replace(/^\[|\]$/g, '')}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-arch-medium mb-4 font-mono">
                    {member.role}
                  </p>
                  <p className="text-sm text-arch-dark/70 font-light leading-relaxed">
                    {member.bio.replace(/^\[|\]$/g, '')}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
