
import Layout from '@/components/layout/Layout';

const About = () => {
  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl mb-12">About Studio RKA</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-2xl md:text-3xl mb-6">Our Vision</h2>
              <p className="text-arch-medium leading-relaxed mb-6">
                Studio RKA was founded in 2010 with a vision to create architectural spaces that harmoniously 
                blend functionality, aesthetics, and sustainability. We believe that great architecture 
                has the power to enhance the quality of life and leave a positive impact on society and the environment.
              </p>
              <p className="text-arch-medium leading-relaxed">
                Our practice is built on the principles of innovative design thinking, meticulous craftsmanship, 
                and a deep understanding of the context in which our buildings exist. We strive to create 
                spaces that are not only visually striking but also enriching for those who inhabit them.
              </p>
            </div>
            <div className="aspect-square bg-arch-lines/5 grid-pattern relative">
              <img 
                src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=800&auto=format&fit=crop" 
                alt="Studio workspace" 
                className="w-full h-full object-cover absolute top-4 left-4"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 md:order-1 aspect-square bg-arch-lines/5 grid-pattern relative">
              <img 
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop" 
                alt="Design process" 
                className="w-full h-full object-cover absolute top-4 right-4"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-2xl md:text-3xl mb-6">Our Process</h2>
              <p className="text-arch-medium leading-relaxed mb-6">
                We approach each project with a collaborative mindset, engaging closely with our clients 
                to understand their unique needs and aspirations. Our design process is iterative and 
                thorough, involving detailed research, conceptual explorations, and rigorous development.
              </p>
              <p className="text-arch-medium leading-relaxed">
                Throughout the journey from concept to completion, we remain committed to excellence in 
                every detail. We leverage the latest technologies while drawing on timeless architectural 
                principles to create spaces that are both contemporary and enduring.
              </p>
            </div>
          </div>
          
          <div className="max-w-3xl mx-auto text-center py-12">
            <h2 className="text-2xl md:text-3xl mb-6">Our Commitments</h2>
            <p className="text-arch-medium leading-relaxed">
              Sustainability is at the core of our practice. We are dedicated to creating environmentally 
              responsible buildings that minimize resource consumption and carbon footprint. Through 
              thoughtful material selection, energy-efficient systems, and biophilic design principles, 
              we strive to create spaces that are in harmony with the natural world.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
