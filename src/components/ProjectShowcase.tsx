import { Link } from 'react-router-dom';
import type { Project } from '../../plugins/content/schema';
import ResponsiveImage from '@/components/ResponsiveImage';

// A project shown large: its cover with two more photos beside it. Used where a category has little to put in a grid.
const ProjectShowcase = ({ project }: { project: Project }) => {
  const [cover, ...others] = project.photos.slice(0, 3);
  const photoClass =
    'w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-out';

  return (
    <Link to={`/projects/${project.id}`} className="group block">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 mb-5">
        <div className="col-span-2 md:row-span-2 aspect-[4/3] overflow-hidden bg-arch-lines/10">
          <ResponsiveImage src={cover.src} alt={cover.alt} sizes="(max-width: 768px) 100vw, 66vw" className={photoClass} />
        </div>
        {others.map(photo => (
          <div key={photo.src} className="relative aspect-[4/3] md:aspect-auto overflow-hidden bg-arch-lines/10">
            <ResponsiveImage src={photo.src} alt={photo.alt} className={`absolute inset-0 ${photoClass}`} />
          </div>
        ))}
      </div>
      <h3 className="text-2xl font-light text-arch-dark tracking-tight group-hover:underline underline-offset-4">{project.title}</h3>
      <p className="text-sm text-arch-medium mt-1">{project.type}, {project.location}</p>
    </Link>
  );
};

export default ProjectShowcase;
