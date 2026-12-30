import { motion } from "framer-motion";
import type { ProjectCardProps } from "../../types/projectTypes";
import { ArrowUpRight, GitBranch } from "lucide-react";

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const reversed = index % 2 !== 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`
        grid items-center gap-10
        lg:grid-cols-2 lg:gap-12
        ${reversed ? "lg:[&>*:first-child]:order-2" : ""}
      `}
    >
      {/* Image Frame */}
      <div className="group relative">
        <div className="border-2 border-border-primary bg-bg-card brutal-shadow-lg transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
          {/* Swiss Browser Bar */}
          <div className="flex items-center justify-between border-b-2 border-border-primary bg-bg-secondary px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 border border-border-primary bg-brand-primary" />
              <span className="h-2.5 w-2.5 border border-border-primary bg-bg-card" />
              <span className="h-2.5 w-2.5 border border-border-primary bg-bg-card" />
            </div>

            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-text-muted">
              CASE // 0{index + 1}
            </span>
          </div>

          <div className="aspect-[16/10] overflow-hidden bg-bg-elevated">
            <img
              src={project.image}
              alt={`${project.title} project`}
              loading="lazy"
              decoding="async"
              className="
                h-full w-full object-cover
                transition-transform duration-500
                group-hover:scale-[1.03]
              "
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div>
        <div className="inline-flex items-center gap-2 border-2 border-border-primary bg-bg-card px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
          <span className="h-2 w-2 bg-brand-primary" />
          {project.category}
        </div>

        <h3 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-text-primary sm:text-4xl">
          {project.title}
        </h3>

        <p className="mt-4 leading-7 text-text-secondary">
          {project.description}
        </p>

        {/* Highlights */}
        <ul className="mt-6 space-y-2.5 border-l-2 border-border-primary pl-4">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 text-sm text-text-secondary"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-primary" />
              {highlight}
            </li>
          ))}
        </ul>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="border border-border-primary bg-bg-card px-2.5 py-1 font-mono text-xs font-medium text-text-primary"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary gap-2 px-5 py-2.5 text-xs"
          >
            View Project
            <ArrowUpRight size={15} />
          </a>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary gap-2 px-5 py-2.5 text-xs"
            >
              <GitBranch size={15} />
              Source Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};
