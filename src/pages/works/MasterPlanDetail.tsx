
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

// Project data
const projectsData = [
  { 
    id: "masterplan-1", 
    title: "Riverside District", 
    location: "Detroit, USA",
    year: "2023",
    description: "This urban renewal project transforms a former industrial area into a vibrant mixed-use district. The master plan prioritizes walkability, green infrastructure, and diverse housing options to create an inclusive neighborhood.",
    images: [
      "https://images.unsplash.com/photo-1524095731963-b4e38d1b3329?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516421717236-3782e0d612d0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592453106305-a3c7086029dc?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "masterplan-2", 
    title: "Cultural Quarter", 
    location: "Philadelphia, USA",
    year: "2022",
    description: "Centered around existing cultural institutions, this master plan creates a cohesive arts district. New public spaces, pedestrian connections, and complementary uses are designed to enhance the visitor experience and support local creative industries.",
    images: [
      "https://images.unsplash.com/photo-1447003341051-dc10c3da96c8?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1488747279002-c8523379faaa?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "masterplan-3", 
    title: "Innovation Campus", 
    location: "Austin, USA",
    year: "2022",
    description: "This master plan for a research and innovation campus integrates academic, commercial, and residential uses. The flexible framework is designed to evolve over time, supporting collaboration between institutions and industry partners.",
    images: [
      "https://images.unsplash.com/photo-1516655855035-d5215bcb5604?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518744352922-5deb73956a4d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1530089711124-1dc5c9a2f09c?q=80&w=800&auto=format&fit=crop"
    ]
  }
];

const MasterPlanDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <Link to="/works/masterplans" className="text-sm text-arch-accent hover:underline">← Back to Master Plans</Link>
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
          <Link to="/works/masterplans" className="text-sm text-arch-accent hover:underline">← Back to Master Plans</Link>
          
          <div className="mt-8 mb-12">
            <h1 className="text-4xl md:text-5xl">{project.title}</h1>
            <div className="mt-4 flex flex-wrap gap-x-12 gap-y-2">
              <p className="opacity-70">{project.location}</p>
              <p className="opacity-70">{project.year}</p>
            </div>
          </div>
          
          {/* Main image */}
          <div className="mb-12">
            <img 
              src={project.images[0]} 
              alt={project.title} 
              className="w-full h-[70vh] object-cover"
            />
          </div>
          
          {/* Project description */}
          <div className="mb-16">
            <h2 className="text-2xl mb-6">Description</h2>
            <p className="max-w-3xl text-lg">{project.description}</p>
          </div>
          
          {/* Additional images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.images.slice(1).map((img, index) => (
              <div key={index} className="aspect-[4/3] overflow-hidden">
                <img 
                  src={img} 
                  alt={`${project.title} - Image ${index + 2}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MasterPlanDetail;
