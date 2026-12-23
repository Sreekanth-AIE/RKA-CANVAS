import { Link } from 'react-router-dom';
import { categories, works } from 'virtual:content';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/PageHeader';
import ResponsiveImage from '@/components/ResponsiveImage';

// One large photo for every category; the projects are on the category pages.
const Works = () => (
  <Layout>
    <section className="pt-8 md:pt-12 pb-24">
      <div className="container mx-auto px-4">
        <PageHeader heading={works.heading} intro={works.body} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categories.map((category, i) => (
            <Link
              key={category.slug}
              to={`/works/${category.slug}`}
              className="group relative block aspect-[4/5] sm:aspect-[5/4] overflow-hidden bg-arch-lines/10 text-white"
            >
              <ResponsiveImage
                src={category.photo}
                alt=""
                priority={i < 2}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-x-0 bottom-0 px-6 md:px-8 pb-6 md:pb-7 pt-28 bg-gradient-to-t from-black/85 via-black/60 to-transparent">
                <h2 className="text-2xl lg:text-4xl font-light tracking-tight mb-2">{category.label}</h2>
                <p className="font-light text-white/90 max-w-lg">{category.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Works;
