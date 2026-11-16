
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

// Project data
const projectsData = [
  { 
    id: "apartment-1", 
    title: "Glass & Stone Apartments", 
    location: "Portland, USA",
    year: "2022",
    description: "This residential tower combines glass and stone in a rhythmic facade pattern. Each unit is designed to maximize views and natural light while ensuring privacy. The building includes communal rooftop gardens and social spaces.",
    images: [
      "https://images.unsplash.com/photo-1497604401993-f2e922e5cb0a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1530334580314-1e7a340426a0?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "apartment-2", 
    title: "Downtown Lofts", 
    location: "Chicago, USA",
    year: "2021",
    description: "This adaptive reuse project transforms a former industrial building into modern urban lofts. The design respects the building's heritage while introducing contemporary elements. Original features like exposed brick, timber beams, and industrial windows are preserved.",
    images: [
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "apartment-3", 
    title: "Waterfront Residences", 
    location: "Boston, USA",
    year: "2023",
    description: "This luxury apartment building features cascading terraces that provide outdoor space for each unit. The facade's shifting planes create visual interest while optimizing views of the harbor and skyline.",
    images: [
      "https://images.unsplash.com/photo-1623298317883-6b70254edf31?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1533779283484-8ad4940aa3a8?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "apartment-4", 
    title: "Urban Micro-Apartments", 
    location: "San Francisco, USA",
    year: "2022",
    description: "This innovative development rethinks urban living with efficient micro-apartments. Each compact unit is carefully designed to maximize functionality through multifunctional furniture, built-in storage, and smart space planning.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1559599101-f09722fb4948?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534595038511-9f219fe0c979?q=80&w=800&auto=format&fit=crop"
    ]
  }
];

const ApartmentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <Link to="/works/apartments" className="text-sm text-arch-accent hover:underline">← Back to Apartments</Link>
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
          <Link to="/works/apartments" className="text-sm text-arch-accent hover:underline">← Back to Apartments</Link>
          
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

export default ApartmentDetail;
