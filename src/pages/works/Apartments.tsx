
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

const ApartmentsPage = () => {
  const projects = [
    { 
      id: "apartment-1", 
      title: "Glass & Stone Apartments", 
      location: "Chicago, USA",
      image: "https://images.unsplash.com/photo-1497604401993-f2e922e5cb0a?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "apartment-2", 
      title: "Skyline Penthouses", 
      location: "Manhattan, New York",
      image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "apartment-3", 
      title: "Riverside Condominiums", 
      location: "Portland, USA",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "apartment-4", 
      title: "Urban Living Complex", 
      location: "Seattle, USA",
      image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "apartment-5", 
      title: "Mixed-Use Development", 
      location: "Austin, USA",
      image: "https://images.unsplash.com/photo-1581404554128-5302ab2c4f78?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "apartment-6", 
      title: "Sustainable Apartment Building", 
      location: "San Francisco, USA",
      image: "https://images.unsplash.com/photo-1533779283484-8ad4940aa3a8?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "apartment-7", 
      title: "Harbor View Residences", 
      location: "Miami, USA",
      image: "https://images.unsplash.com/photo-1669071192880-0a94316e6e09?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "apartment-8", 
      title: "City Center Lofts", 
      location: "Boston, USA",
      image: "https://images.unsplash.com/photo-1615529162406-fea076c75ss8?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "apartment-9", 
      title: "Mountain View Apartments", 
      location: "Denver, USA",
      image: null,
      featured: false
    },
    { 
      id: "apartment-10", 
      title: "Lakeside Residences", 
      location: "Toronto, Canada",
      image: null,
      featured: false
    }
  ];

  // State for hover effect and shuffled projects
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [shuffledProjects, setShuffledProjects] = useState([...projects]);
  
  // Shuffle the non-featured project images on load
  useEffect(() => {
    const featured = projects.filter(p => p.featured);
    const nonFeatured = [...projects.filter(p => !p.featured)];
    
    // Fisher-Yates shuffle algorithm for the non-featured projects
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
            <h1 className="text-4xl md:text-5xl mt-6">Apartments</h1>
            <p className="mt-4 text-lg max-w-2xl">Our multi-residential projects balance density with quality living spaces, creating communities that foster connection while respecting individual privacy.</p>
          </div>
          
          {/* Two column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left column - Project list */}
            <div>
              {/* Featured Projects List */}
              <div className="mb-10">
                {shuffledProjects
                  .filter(project => project.featured)
                  .map((project) => (
                    <div key={project.id} className="mb-6">
                      <Link 
                        to={`/works/apartments/${project.id}`}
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

              {/* Separator line with more spacing */}
              <div className="border-t border-arch-lines my-10"></div>

              {/* Regular Projects List */}
              <div>
                {shuffledProjects
                  .filter(project => !project.featured)
                  .map((project) => (
                    <div key={project.id} className="mb-4">
                      <Link 
                        to={`/works/apartments/${project.id}`}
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

            {/* Right column - Images with adjusted sizes and spacing */}
            <div className="grid grid-cols-2 gap-3 content-start">
              {shuffledProjects.map((project) => (
                <div 
                  key={project.id} 
                  className={`${project.featured ? 'col-span-2 aspect-[16/9] mb-3' : 'aspect-[4/3]'} overflow-hidden bg-arch-accent/5`}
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ApartmentsPage;
