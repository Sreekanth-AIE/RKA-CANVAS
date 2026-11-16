import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

const OfficesPage = () => {
  const projects = [
    { 
      id: "office-1", 
      title: "Urban Office Tower", 
      location: "San Francisco, USA",
      image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "office-2", 
      title: "Creative Co-Working", 
      location: "Seattle, USA",
      image: "https://images.unsplash.com/photo-1572025442646-866d16c84a54?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "office-3", 
      title: "Corporate Headquarters", 
      location: "New York, USA",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "office-4", 
      title: "Tech Campus", 
      location: "Austin, USA",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "office-5", 
      title: "Financial Center", 
      location: "Chicago, USA",
      image: "https://images.unsplash.com/photo-1462826303086-329426d1aef5?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "office-6", 
      title: "Innovation Lab", 
      location: "Boston, USA",
      image: "https://images.unsplash.com/photo-1505409859467-3a796fd5798e?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "office-7", 
      title: "Innovation Hub", 
      location: "Portland, USA",
      image: null,
      featured: false
    },
    { 
      id: "office-8", 
      title: "Design Studio", 
      location: "Miami, USA",
      image: null,
      featured: false
    },
    { 
      id: "office-9", 
      title: "Tech Pavilion", 
      location: "Denver, USA",
      image: null,
      featured: false
    },
    { 
      id: "office-10", 
      title: "Startup Campus", 
      location: "Montreal, Canada",
      image: null,
      featured: false
    }
  ];

  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [shuffledProjects, setShuffledProjects] = useState([...projects]);
  
  useEffect(() => {
    const featured = projects.filter(p => p.featured);
    const nonFeatured = [...projects.filter(p => !p.featured)];
    
    for (let i = nonFeatured.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nonFeatured[i], nonFeatured[j]] = [nonFeatured[j], nonFeatured[i]];
    }
    
    setShuffledProjects([...featured, ...nonFeatured]);
  }, []);

  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <Link to="/works" className="text-sm text-arch-accent hover:underline">← Back to Works</Link>
            <h1 className="text-4xl md:text-5xl mt-6">Offices</h1>
            <p className="mt-4 text-lg max-w-2xl">Our commercial office designs prioritize productivity, collaboration, and employee well-being, creating spaces that inspire innovation and reflect company culture.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="mb-10">
                {shuffledProjects
                  .filter(project => project.featured)
                  .map((project) => (
                    <div key={project.id} className="mb-6">
                      <Link 
                        to={`/works/offices/${project.id}`}
                        className={`block group ${hoveredProject === project.id ? 'text-arch-dark' : ''}`}
                        onMouseEnter={() => setHoveredProject(project.id)}
                        onMouseLeave={() => setHoveredProject(null)}
                      >
                        <h3 className="text-xl uppercase group-hover:text-arch-dark transition-colors duration-300">{project.title}</h3>
                        <p className="text-sm text-arch-medium mt-1">{project.location}</p>
                      </Link>
                    </div>
                ))}
              </div>

              <div className="border-t border-arch-lines my-10"></div>

              <div>
                {shuffledProjects
                  .filter(project => !project.featured)
                  .map((project) => (
                    <div key={project.id} className="mb-4">
                      <Link 
                        to={`/works/offices/${project.id}`}
                        className={`block group ${hoveredProject === project.id ? 'text-arch-dark' : ''}`}
                        onMouseEnter={() => setHoveredProject(project.id)}
                        onMouseLeave={() => setHoveredProject(null)}
                      >
                        <h3 className="text-base uppercase group-hover:text-arch-dark transition-colors duration-300">{project.title}</h3>
                        <p className="text-xs text-arch-medium mt-0.5">{project.location}</p>
                      </Link>
                    </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-6 gap-3 content-start">
              {shuffledProjects.map((project, index) => {
                // Create a more visually interesting layout
                let columnSpan = "col-span-2";
                let aspectRatio = "aspect-[4/3]";
                
                // Make featured projects larger
                if (project.featured) {
                  // First featured project spans 4 columns
                  if (index === 0) {
                    columnSpan = "col-span-3";
                    aspectRatio = "aspect-[3/2]";
                  } 
                  // Second featured project spans 3 columns
                  else if (index === 1) {
                    columnSpan = "col-span-3";
                    aspectRatio = "aspect-[3/2]";
                  }
                  // Third featured project spans 3 columns
                  else if (index === 2) {
                    columnSpan = "col-span-3";
                    aspectRatio = "aspect-[3/2]";
                  }
                }
                
                return (
                  <Link
                    key={project.id}
                    to={`/works/offices/${project.id}`}
                    className={`${columnSpan} ${aspectRatio} overflow-hidden bg-arch-accent/5 hover:shadow-md transition-all duration-300`}
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                  >
                    {project.image ? (
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className={`w-full h-full object-cover transition-all duration-500 ${hoveredProject === project.id ? '' : 'grayscale'}`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-arch-medium">
                        Coming Soon
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OfficesPage;
