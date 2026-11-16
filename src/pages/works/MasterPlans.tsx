
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

const MasterPlansPage = () => {
  const projects = [
    { 
      id: "masterplan-1", 
      title: "Waterfront Development", 
      location: "San Diego, USA",
      image: "https://images.unsplash.com/photo-1524095731963-b4e38d1b3329?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "masterplan-2", 
      title: "Garden District", 
      location: "Portland, USA",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "masterplan-3", 
      title: "Urban Revitalization", 
      location: "Detroit, USA",
      image: "https://images.unsplash.com/photo-1530695440407-21fef47230b1?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "masterplan-4", 
      title: "Eco Community", 
      location: "Santa Fe, USA",
      image: "https://images.unsplash.com/photo-1517823382935-51bfcb0ec6bc?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "masterplan-5", 
      title: "Innovation District", 
      location: "Boston, USA",
      image: "https://images.unsplash.com/photo-1475552113915-6fcb52652ba2?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "masterplan-6", 
      title: "Coastal Resort", 
      location: "Miami, USA",
      image: "https://images.unsplash.com/photo-1510797215324-95aa89f43c33?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "masterplan-7", 
      title: "Smart City Development", 
      location: "Austin, USA",
      image: null,
      featured: false
    },
    { 
      id: "masterplan-8", 
      title: "Cultural District", 
      location: "Montreal, Canada",
      image: null,
      featured: false
    },
    { 
      id: "masterplan-9", 
      title: "Sustainable Township", 
      location: "Denver, USA",
      image: null,
      featured: false
    },
    { 
      id: "masterplan-10", 
      title: "Innovation Corridor", 
      location: "Seattle, USA",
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
            <h1 className="text-4xl md:text-5xl mt-6">Master Plans</h1>
            <p className="mt-4 text-lg max-w-2xl">Our master planning approach integrates architecture, landscape, and infrastructure to create cohesive environments that evolve sustainably over time.</p>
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
                        to={`/works/masterplans/${project.id}`}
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
                        to={`/works/masterplans/${project.id}`}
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

export default MasterPlansPage;
