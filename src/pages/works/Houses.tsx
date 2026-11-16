
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

const HousesPage = () => {
  const projects = [
    { 
      id: "house-1", 
      title: "Riverside Residence", 
      location: "New York, USA",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "house-2", 
      title: "Hillside Villa", 
      location: "Los Angeles, USA",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "house-3", 
      title: "Lakefront Cabin", 
      location: "Montana, USA",
      image: "https://images.unsplash.com/photo-1613575831056-0acd5da8f085?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "house-4", 
      title: "Desert Retreat", 
      location: "Arizona, USA",
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "house-5", 
      title: "Beach House", 
      location: "Miami, USA",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "house-6", 
      title: "Mountain Lodge", 
      location: "Colorado, USA",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "house-7", 
      title: "Urban Townhouse", 
      location: "Chicago, USA",
      image: null,
      featured: false
    },
    { 
      id: "house-8", 
      title: "Suburban Family Home", 
      location: "Boston, USA",
      image: null,
      featured: false
    },
    { 
      id: "house-9", 
      title: "Coastal Villa", 
      location: "San Diego, USA",
      image: null,
      featured: false
    },
    { 
      id: "house-10", 
      title: "Mountain View Estate", 
      location: "Vancouver, Canada",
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
            <h1 className="text-4xl md:text-5xl mt-6">Houses</h1>
            <p className="mt-4 text-lg max-w-2xl">Our residential architecture focuses on creating homes that balance aesthetic beauty with practical functionality, always considering the unique context and client needs.</p>
          </div>
          
          {/* Two column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left column - Project list */}
            <div>
              {/* Featured Projects List */}
              <div className="mb-10">
                {shuffledProjects
                  .filter(project => project.featured)
                  .map((project) => (
                    <div key={project.id} className="mb-6">
                      <Link 
                        to={`/works/houses/${project.id}`}
                        className={`block transition-colors duration-300 group ${hoveredProject === project.id ? 'text-arch-dark font-medium' : ''}`}
                        onMouseEnter={() => setHoveredProject(project.id)}
                        onMouseLeave={() => setHoveredProject(null)}
                      >
                        <h3 className="text-xl uppercase">{project.title}</h3>
                        <p className="text-sm text-arch-medium">{project.location}</p>
                      </Link>
                    </div>
                ))}
              </div>

              {/* Separator line */}
              <div className="border-t border-arch-lines my-8"></div>

              {/* Regular Projects List */}
              <div>
                {shuffledProjects
                  .filter(project => !project.featured)
                  .map((project) => (
                    <div key={project.id} className="mb-4">
                      <Link 
                        to={`/works/houses/${project.id}`}
                        className={`block transition-colors duration-300 ${hoveredProject === project.id ? 'text-arch-dark font-medium' : ''}`}
                        onMouseEnter={() => setHoveredProject(project.id)}
                        onMouseLeave={() => setHoveredProject(null)}
                      >
                        <h3 className="text-base uppercase">{project.title}</h3>
                        <p className="text-xs text-arch-medium">{project.location}</p>
                      </Link>
                    </div>
                ))}
              </div>
            </div>

            {/* Right column - Images */}
            <div className="grid grid-cols-2 gap-4 content-start">
              {shuffledProjects.map((project) => (
                <div 
                  key={project.id} 
                  className={`${project.featured ? 'col-span-2 aspect-[16/9]' : 'aspect-square'} overflow-hidden`}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className={`w-full h-full object-cover transition-all duration-500 ${hoveredProject === project.id ? '' : 'grayscale'}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HousesPage;
