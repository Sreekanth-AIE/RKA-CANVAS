import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';

const Works = () => {
  // Data for our categories
  const categories = [
    { name: "Houses", path: "/works/houses", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop" },
    { name: "Offices", path: "/works/offices", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800&auto=format&fit=crop" },
    { name: "Apartments", path: "/works/apartments", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop" },
    { name: "Master Plans", path: "/works/masterplans", image: "https://images.unsplash.com/photo-1524095731963-b4e38d1b3329?q=80&w=800&auto=format&fit=crop" },
  ];
  
  // Featured projects data
  const featuredProjects = [
    { 
      id: "project-1", 
      title: "Riverside Residence", 
      category: "Houses",
      location: "New York, USA",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800&auto=format&fit=crop",
      featured: true
    },
    { 
      id: "project-2", 
      title: "Urban Office Tower", 
      category: "Offices",
      location: "San Francisco, USA",
      image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "project-3", 
      title: "Glass & Stone Apartments", 
      category: "Apartments",
      location: "Chicago, USA",
      image: "https://images.unsplash.com/photo-1497604401993-f2e922e5cb0a?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "project-4", 
      title: "Hillside Villa", 
      category: "Houses",
      location: "Los Angeles, USA",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "project-5", 
      title: "Creative Co-Working", 
      category: "Offices",
      location: "Seattle, USA",
      image: "https://images.unsplash.com/photo-1572025442646-866d16c84a54?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
    { 
      id: "project-6", 
      title: "Downtown Lofts", 
      category: "Apartments",
      location: "New York, USA",
      image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=800&auto=format&fit=crop",
      featured: false
    },
  ];

  // State for tracking hover and storing shuffled project images
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [shuffledProjects, setShuffledProjects] = useState([...featuredProjects]);

  // Shuffle the non-featured project images on load
  useEffect(() => {
    const featured = featuredProjects.filter(p => p.featured);
    const nonFeatured = [...featuredProjects.filter(p => !p.featured)];
    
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
          <h1 className="text-4xl md:text-5xl mb-12">Our Works</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left column - Project list */}
            <div>
              <h2 className="text-2xl md:text-3xl mb-8">Projects</h2>
              <div className="space-y-8">
                {/* Featured Projects List */}
                <div className="mb-10">
                  {shuffledProjects
                    .filter(project => project.featured)
                    .map((project) => (
                      <div key={project.id} className="mb-6">
                        <Link 
                          to={`/works/${project.category.toLowerCase()}/${project.id}`}
                          className={`block transition-colors duration-300 group ${hoveredProject === project.id ? 'text-arch-dark font-medium' : ''}`}
                          onMouseEnter={() => setHoveredProject(project.id)}
                          onMouseLeave={() => setHoveredProject(null)}
                        >
                          <h3 className="text-xl uppercase group-hover:text-arch-dark transition-colors duration-300">{project.title}</h3>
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
                          to={`/works/${project.category.toLowerCase()}/${project.id}`}
                          className={`block transition-colors duration-300 ${hoveredProject === project.id ? 'text-arch-dark font-medium' : ''}`}
                          onMouseEnter={() => setHoveredProject(project.id)}
                          onMouseLeave={() => setHoveredProject(null)}
                        >
                          <h3 className="text-base uppercase group-hover:text-arch-dark transition-colors duration-300">{project.title}</h3>
                          <p className="text-xs text-arch-medium">{project.location}</p>
                        </Link>
                      </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column - Images with updated grid layout */}
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 content-start">
              {shuffledProjects.map((project) => (
                <Link 
                  key={project.id}
                  to={`/works/${project.category.toLowerCase()}/${project.id}`}
                  className={`${
                    project.featured 
                      ? 'col-span-2 row-span-2 aspect-[4/3]' 
                      : 'aspect-square'
                  } overflow-hidden bg-arch-accent/5 group`}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className={`w-full h-full object-cover transition-all duration-500 ${
                        hoveredProject === project.id ? '' : 'grayscale'
                      } group-hover:scale-105`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-arch-medium text-sm">
                      Coming Soon
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Categories section */}
          <div className="mt-20">
            <h2 className="text-2xl md:text-3xl mb-8">Categories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link 
                  key={category.name} 
                  to={category.path}
                  className="block group"
                >
                  <div className="relative aspect-square overflow-hidden mb-3">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-arch-dark/20 group-hover:bg-transparent transition-colors duration-300"></div>
                  </div>
                  <h3 className="text-lg">{category.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Works;
