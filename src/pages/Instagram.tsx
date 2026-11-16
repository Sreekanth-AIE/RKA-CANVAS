
import Layout from '@/components/layout/Layout';
import { Instagram as InstagramIcon, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Instagram = () => {
  // Mock Instagram posts
  const instagramPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=400&auto=format&fit=crop",
      caption: "Modern villa design featuring clean lines and natural materials #architecture #design",
      likes: 245,
      comments: 18
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=400&auto=format&fit=crop",
      caption: "Studio meeting discussing our latest residential project #behindthescenes",
      likes: 187,
      comments: 12
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=400&auto=format&fit=crop",
      caption: "Site visit to our hillside project. Construction is progressing well! #wip",
      likes: 210,
      comments: 24
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=400&auto=format&fit=crop",
      caption: "Detail shot of the custom staircase we designed for the Rivera Residence #details",
      likes: 276,
      comments: 31
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=400&auto=format&fit=crop",
      caption: "Evening atmosphere at our recently completed modern apartment complex #nightphotography",
      likes: 328,
      comments: 27
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1600563438938-a9a27215d616?q=80&w=400&auto=format&fit=crop",
      caption: "The perfect blend of indoor and outdoor living in our latest residential project #indooroutdoor",
      likes: 294,
      comments: 22
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3fc?q=80&w=400&auto=format&fit=crop",
      caption: "Model making in the studio - an important part of our design process #processwork",
      likes: 156,
      comments: 14
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400&auto=format&fit=crop",
      caption: "Sustainable materials feature prominently in our ecological house design #sustainability",
      likes: 264,
      comments: 29
    },
    {
      id: 9,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=400&auto=format&fit=crop",
      caption: "Early morning light in our recently completed minimalist office space #officedesign",
      likes: 201,
      comments: 16
    }
  ];

  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
            <h1 className="text-4xl md:text-5xl mb-4 md:mb-0 flex items-center gap-3">
              <InstagramIcon className="text-arch-medium" />
              Follow Our Journey
            </h1>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-arch-medium hover:text-arch-dark group"
            >
              @studio.rka 
              <ExternalLink size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          
          <div className="mb-12">
            <p className="text-lg text-arch-medium max-w-3xl">
              Follow us on Instagram for behind-the-scenes content, project updates, and design inspiration. 
              Join our community of architecture enthusiasts and stay updated on our latest work.
            </p>
          </div>
          
          {/* Instagram Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {instagramPosts.map(post => (
              <div key={post.id} className="group cursor-pointer">
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={`Instagram post ${post.id}`} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                    <p className="text-sm line-clamp-2 mb-2">{post.caption}</p>
                    <div className="flex items-center gap-4 text-xs">
                      <span>{post.likes} likes</span>
                      <span>{post.comments} comments</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button
              asChild
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-6 rounded-none"
            >
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <InstagramIcon size={20} />
                Follow on Instagram
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Instagram;
