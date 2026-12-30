import { motion } from "framer-motion";
import { TOOLKIT_CATEGORIES } from "../../data/projects";
import { GitBranch } from "lucide-react";

const EngineeringToolkit = () => {
  return (
    <section
      id="stack"
      className="relative border-b-2 border-border-primary bg-bg-primary bg-swiss-grid py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <p className="swiss-kicker">
            <span className="inline-block h-2.5 w-2.5 bg-brand-primary" />
            06 // Engineering Toolkit
          </p>

          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-text-primary sm:text-5xl">
            The tools behind
            <span className="block text-text-muted">the work.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            A practical toolkit built around modern frontend development,
            scalable architecture, and reliable product experiences.
          </p>
        </motion.div>

        {/* Toolkit Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {TOOLKIT_CATEGORIES.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className="portfolio-card portfolio-card-hover group p-7 sm:p-8"
              >
                {/* Header */}
                <div className="flex items-start justify-between border-b-2 border-border-secondary pb-5">
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-text-primary">
                      {category.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-6 text-text-muted">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-border-primary bg-bg-secondary text-text-primary transition-colors duration-150 group-hover:bg-brand-primary group-hover:text-brand-ink">
                    <Icon size={19} />
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {category.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="
                        swiss-tag
                        hover:bg-brand-primary
                        hover:text-brand-ink
                      "
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-12 flex items-center gap-3 border-t-2 border-border-primary pt-8"
        >
          <span className="flex h-8 w-8 items-center justify-center border-2 border-border-primary bg-brand-primary text-brand-ink">
            <GitBranch size={15} />
          </span>

          <p className="font-mono text-xs font-medium uppercase tracking-wider text-text-secondary">
            Always learning, experimenting, and improving the way I build.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EngineeringToolkit;
