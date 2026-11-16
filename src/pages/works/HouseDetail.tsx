
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

// Project data (in a real app, this would come from an API or CMS)
const projectsData = [
  { 
    id: "house-1", 
    title: "Riverside Residence", 
    location: "New York, USA",
    year: "2023",
    description: "A modern waterfront residence that seamlessly blends indoor and outdoor spaces. This project features floor-to-ceiling glass walls, sustainable materials, and a minimalist aesthetic that complements the natural surroundings.",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop", 
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "house-2", 
    title: "Hillside Villa", 
    location: "Los Angeles, USA",
    year: "2022",
    description: "Perched on a hillside with panoramic views, this villa is designed to integrate with its sloping site. The terraced architecture creates multiple outdoor living spaces while ensuring privacy and maximizing the stunning vistas.",
    images: [
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-f8261a3f7038?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "house-3", 
    title: "Lakefront Cabin", 
    location: "Montana, USA",
    year: "2021",
    description: "This contemporary cabin reinterprets traditional mountain architecture with modern materials and techniques. The design prioritizes views of the lake while creating cozy interior spaces perfect for gathering with family and friends.",
    images: [
      "https://images.unsplash.com/photo-1613575831056-0acd5da8f085?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527030280862-64139fba04ca?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "house-4", 
    title: "Desert Retreat", 
    location: "Arizona, USA",
    year: "2023",
    description: "Designed to withstand extreme desert conditions while providing comfort, this residence uses thermal mass, strategic shading, and careful orientation to create a sustainable living environment in a harsh climate.",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509600110300-21b9d5fedeb7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1487700160041-babef9c3cb55?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "house-5", 
    title: "Beach House", 
    location: "Miami, USA",
    year: "2022",
    description: "This coastal home features hurricane-resistant construction and elevated living spaces. Large windows and open plan interiors maximize ocean views, while natural materials and a neutral color palette create a relaxed beach atmosphere.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519974719765-e6559eac2575?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "house-6", 
    title: "Mountain Lodge", 
    location: "Colorado, USA",
    year: "2021",
    description: "A contemporary take on the traditional mountain lodge, this residence uses locally sourced timber and stone. The design features expansive glass to frame mountain views while heavy insulation and geothermal heating ensure year-round comfort.",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549517045-bc93de075e53?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "house-7", 
    title: "Urban Townhouse", 
    location: "Chicago, USA",
    year: "2023",
    description: "This city townhouse maximizes a narrow lot through a vertical design. The interior features multi-level living spaces connected by a sculptural staircase, with a rooftop terrace that provides outdoor space in an urban setting.",
    images: [
      "https://images.unsplash.com/photo-1594336706123-6e4af71f5bc4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=800&auto=format&fit=crop"
    ]
  },
  { 
    id: "house-8", 
    title: "Suburban Family Home", 
    location: "Boston, USA",
    year: "2022",
    description: "Designed for modern family living, this home balances private and shared spaces. An open plan ground floor encourages family interaction, while thoughtfully designed private areas provide quiet retreats for individual activities.",
    images: [
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800&auto=format&fit=crop"
    ]
  },
];

const HouseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find(p => p.id === id);

  // If project not found, show a simple message
  if (!project) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <Link to="/works/houses" className="text-sm text-arch-accent hover:underline">← Back to Houses</Link>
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
          <Link to="/works/houses" className="text-sm text-arch-accent hover:underline">← Back to Houses</Link>
          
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

export default HouseDetail;
