
import Layout from '@/components/layout/Layout';
import HomeCarousel from '@/components/home/HomeCarousel';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Layout>
      {/* Hero Carousel */}
      <HomeCarousel />
      
      {/* Featured Projects */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 md:mb-0">Featured Projects</h2>
            <Link 
              to="/works" 
              className="flex items-center gap-2 text-arch-medium hover:text-arch-dark group"
            >
              View all projects 
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Featured Project 1 */}
            <div className="project-card group">
              <Link to="/works/project-1">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800&auto=format&fit=crop" 
                    alt="Riverside House" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 p-4 text-white">
                      <h3 className="text-xl font-light">Riverside Residence</h3>
                      <p className="text-sm opacity-80">Houses</p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            
            {/* Featured Project 2 */}
            <div className="project-card group">
              <Link to="/works/project-2">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1496307653780-42ee777d4833?q=80&w=800&auto=format&fit=crop" 
                    alt="Urban Office Tower" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 p-4 text-white">
                      <h3 className="text-xl font-light">Urban Office Tower</h3>
                      <p className="text-sm opacity-80">Offices</p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            
            {/* Featured Project 3 */}
            <div className="project-card group">
              <Link to="/works/project-3">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1497604401993-f2e922e5cb0a?q=80&w=800&auto=format&fit=crop" 
                    alt="Glass & Stone Apartments" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 p-4 text-white">
                      <h3 className="text-xl font-light">Glass & Stone Apartments</h3>
                      <p className="text-sm opacity-80">Apartments</p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Studio Values */}
      <section className="py-16 bg-arch-dark text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl mb-6">Our Approach</h2>
            <p className="text-lg md:text-xl opacity-80 leading-relaxed">
              Studio RKA creates spaces that enhance the human experience through thoughtful design. 
              We believe in the power of architecture to elevate everyday life while respecting 
              the environment and embracing sustainable practices.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
