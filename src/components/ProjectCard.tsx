import type { ProjectItem } from '../content/translations/types';
import { PlaceholderImage } from './PlaceholderImage';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <PlaceholderImage
          src={project.imageSrc}
          alt={project.imageAlt}
          fallbackText={project.imageFallbackText}
        />
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span className="tag">{project.platformOrEngine}</span>
          <span className="tag tag-neutral">{project.type}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-details">
          {project.details.map((detail) => (
            <div key={detail.label}>
              <strong>{detail.label}:</strong> {detail.value}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
