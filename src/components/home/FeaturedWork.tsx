import { motion } from "framer-motion";
import { ProjectCard } from "../common/ProjectCard";
import { PROJECTS } from "../../data/projects";

const FeaturedWork = () => {
  return (
    <section
      id="work"
      className="relative border-b-2 border-border-primary bg-bg-secondary py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <p className="swiss-kicker">
            <span className="inline-block h-2.5 w-2.5 bg-brand-primary" />
            03 // Featured Work
          </p>

          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-text-primary sm:text-5xl">
            Projects built for
            <span className="block text-text-muted">
              real-world problems.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            A selection of products and systems I&apos;ve worked on, focusing on
            architecture, usability, and maintainability.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="mt-16 space-y-20">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
