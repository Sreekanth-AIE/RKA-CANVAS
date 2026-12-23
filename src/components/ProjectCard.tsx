import { Link } from 'react-router-dom';
import type { Project } from '../../plugins/content/schema';
import ResponsiveImage from '@/components/ResponsiveImage';
import { isPlaceholder } from '@/lib/placeholder';

interface ProjectCardProps {
  project: Project;
  /** Small label on the photo. */
  badge: string;
  /** Text at the bottom right, next to the location. */
  detail: string;
}

// The photo is grey until the visitor points at the card.
const ProjectCard = ({ project, badge, detail }: ProjectCardProps) => (
  <Link to={`/projects/${project.id}`} className="group block">
    <div className="relative aspect-[4/3] overflow-hidden bg-arch-lines/10 mb-4">
      <ResponsiveImage
        src={project.photos[0].src}
        alt={project.photos[0].alt}
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-103 transition-all duration-500 ease-out"
      />
      <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm text-[10px] uppercase tracking-widest px-2 py-1 text-arch-dark">
        {badge}
      </div>
    </div>

    <div className="space-y-1">
      <div className="flex justify-between items-baseline gap-2">
        <h3 className="text-lg font-light text-arch-dark group-hover:underline underline-offset-4 tracking-tight">
          {project.title}
        </h3>
        {!isPlaceholder(project.year) && (
          <span className="text-xs text-arch-medium font-mono">{project.year}</span>
        )}
      </div>
      <div className="flex justify-between text-xs text-arch-medium">
        <span>{project.location}</span>
        <span>{detail}</span>
      </div>
    </div>
  </Link>
);

export default ProjectCard;
