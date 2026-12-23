import { ExternalLink, Heart, Instagram as InstagramIcon, MessageCircle } from 'lucide-react';
import { instagram, site } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import ResponsiveImage from '@/components/ResponsiveImage';

const Instagram = () => (
  <Layout>
    <section className="pt-8 md:pt-12 pb-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 pb-8 border-b border-arch-lines/15 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-arch-medium block mb-2 font-mono">{instagram.kicker}</span>
            <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-2">{instagram.heading}</h1>
            <p className="text-arch-medium text-sm font-light">{instagram.body[0]}</p>
          </div>

          <a
            href={site.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-arch-dark text-white dark:text-arch-background text-xs uppercase tracking-widest font-medium hover:bg-black dark:hover:bg-white transition-colors"
          >
            <InstagramIcon size={14} />
            <span>{site.instagram_handle}</span>
            <ExternalLink size={12} />
          </a>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {instagram.posts.map(post => (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative aspect-square bg-arch-lines/10 overflow-hidden"
            >
              <ResponsiveImage
                src={post.photo}
                alt={post.caption}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-white">
                <p className="text-xs line-clamp-4 font-light leading-relaxed">{post.caption}</p>
                <div className="flex items-center gap-4 text-xs font-mono text-white/80">
                  <span className="flex items-center gap-1">
                    <Heart size={12} fill="currentColor" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={12} /> {post.comments}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Instagram;
