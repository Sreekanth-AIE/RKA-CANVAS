
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

// Project data
const projectsData = [
  { 
    id: "office-1", 
    title: "Urban Office Tower", 
    location: "San Francisco, USA",
    year: "2022",
    description: "A sustainable office tower in the heart of downtown that prioritizes employee wellbeing through natural light, biophilic design principles, and flexible workspaces that adapt to changing needs.",
    images: [
      "https://images.unsplash.com/photo-1496307653780-42ee777d4833?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1577760258779-e8d2c160f922?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1489974758758-64a174cc5463?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "office-2", 
    title: "Creative Co-Working", 
    location: "Seattle, USA",
    year: "2023",
    description: "This adaptive reuse project transforms a historic warehouse into a dynamic co-working environment. The design celebrates the building's industrial character while introducing modern elements that support contemporary work styles.",
    images: [
      "https://images.unsplash.com/photo-1572025442646-866d16c84a54?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1572025442646-866d16c84a54?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "office-3", 
    title: "Corporate Headquarters", 
    location: "New York, USA",
    year: "2021",
    description: "This flagship headquarters embodies the client's brand identity and corporate values. The design includes versatile meeting areas, social spaces, and quiet zones to support different work modes and enhance collaboration.",
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "office-4", 
    title: "Tech Campus", 
    location: "Austin, USA",
    year: "2023",
    description: "This sprawling tech campus integrates multiple buildings in a park-like setting. The architecture promotes cross-pollination of ideas through interconnected buildings and outdoor gathering spaces.",
    images: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1622126807280-9b5b32b28e77?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520881363902-a0ff4e722963?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "office-5", 
    title: "Financial Center", 
    location: "Chicago, USA",
    year: "2022",
    description: "This financial services headquarters balances security and transparency. The design features advanced technological infrastructure, client-facing presentation spaces, and employee areas optimized for focus work.",
    images: [
      "https://images.unsplash.com/photo-1462826303086-329426d1aef5?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1564069114553-7215e1ff1890?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "office-6", 
    title: "Innovation Lab", 
    location: "Boston, USA",
    year: "2023",
    description: "Designed to foster innovation, this research facility features modular spaces that can be quickly reconfigured as projects evolve. The architecture emphasizes transparency to promote knowledge sharing across disciplines.",
    images: [
      "https://images.unsplash.com/photo-1505409859467-3a796fd5798e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1545972154-9bb223aac798?q=80&w=800&auto=format&fit=crop"
    ]
  },
];

const OfficeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <Link to="/works/offices" className="text-sm text-arch-accent hover:underline">← Back to Offices</Link>
          <h1 className="text-4xl mt-6">Project Not Found</h1>
          <p className="mt-4">Sorry, the project you're looking for doesn't exist.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Link to="/works/offices" className="text-sm text-arch-accent hover:underline">← Back to Offices</Link>
          
          <div className="mt-8 mb-12">
            <h1 className="text-4xl md:text-5xl">{project.title}</h1>
            <div className="mt-4 flex flex-wrap gap-x-12 gap-y-2">
              <p className="opacity-70">{project.location}</p>
              <p className="opacity-70">{project.year}</p>
            </div>
          </div>
          
          {/* Alternating layout sections */}
          <div className="space-y-24">
            {/* First section - Image right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-2xl mb-6">Description</h2>
                <p className="text-lg">{project.description}</p>
              </div>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={project.images[0]} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Second section - Image left */}
            {project.images[1] && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="aspect-[4/3] overflow-hidden lg:order-1">
                  <img 
                    src={project.images[1]} 
                    alt={`${project.title} - Second view`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:order-2">
                  <h2 className="text-2xl mb-6">Features</h2>
                  <p className="text-lg">The project incorporates sustainable design principles and innovative workspace solutions to create an environment that promotes collaboration and productivity.</p>
                </div>
              </div>
            )}

            {/* Third section - Image right */}
            {project.images[2] && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-2xl mb-6">Innovation</h2>
                  <p className="text-lg">Advanced technology integration and flexible space planning allow this project to adapt to changing workplace needs while maintaining its architectural integrity.</p>
                </div>
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.images[2]} 
                    alt={`${project.title} - Third view`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OfficeDetail;
