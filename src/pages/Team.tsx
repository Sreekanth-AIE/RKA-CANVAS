
import Layout from '@/components/layout/Layout';

const Team = () => {
  const teamMembers = [
    {
      name: "Alex Rivera",
      role: "Principal Architect",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
      bio: "Alex founded Studio RKA in 2010 and leads our design vision with over 20 years of experience in residential and commercial architecture."
    },
    {
      name: "Kai Yamamoto",
      role: "Design Director",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
      bio: "Kai oversees our design process and ensures the highest quality in all project developments."
    },
    {
      name: "Amara Wilson",
      role: "Project Manager",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
      bio: "Amara brings organizational excellence to our team, coordinating complex projects from concept to completion."
    },
    {
      name: "Thomas Chen",
      role: "Senior Architect",
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop",
      bio: "With expertise in sustainable design, Thomas leads our green building initiatives."
    },
    {
      name: "Sophia Rodriguez",
      role: "Interior Designer",
      image: "https://images.unsplash.com/photo-1616002411355-49593fd89b7f?q=80&w=400&auto=format&fit=crop",
      bio: "Sophia creates cohesive interior spaces that complement our architectural vision."
    },
    {
      name: "Julian Park",
      role: "3D Visualization Artist",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
      bio: "Julian brings our designs to life through stunning visualizations and animations."
    },
    {
      name: "Elena Petrov",
      role: "Landscape Architect",
      image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=400&auto=format&fit=crop",
      bio: "Elena creates outdoor spaces that extend and enhance our architectural concepts."
    },
    {
      name: "Marcus Johnson",
      role: "Technical Director",
      image: "https://images.unsplash.com/photo-1542178243-bc20204b769f?q=80&w=400&auto=format&fit=crop",
      bio: "Marcus ensures that our designs are technically sound and buildable."
    }
  ];

  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl mb-12">Our Team</h1>
          
          <div className="max-w-3xl mb-16">
            <p className="text-lg text-arch-medium leading-relaxed">
              Studio RKA is built on collaboration, creativity, and expertise. Our diverse team brings together 
              professionals from various backgrounds in architecture, design, and planning to deliver 
              exceptional projects that exceed client expectations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="group">
                <div className="relative aspect-square overflow-hidden mb-4">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <h3 className="text-xl font-light mb-1">{member.name}</h3>
                <p className="text-arch-medium text-sm mb-3">{member.role}</p>
                <p className="text-sm text-arch-medium">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
