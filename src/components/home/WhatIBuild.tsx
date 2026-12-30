import { motion } from "framer-motion";
import { SERVICES } from "../../data/projects";

const WhatIBuild = () => {
  return (
    <section className="relative border-b-2 border-border-primary bg-bg-primary bg-swiss-grid py-24 sm:py-28">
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
            02 // What I Build
          </p>

          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-text-primary sm:text-5xl">
            Not just interfaces.
            <span className="block text-text-muted">
              Production-ready frontend systems.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            I focus on building frontend systems that are scalable,
            maintainable, and designed around real product requirements.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="portfolio-card portfolio-card-hover group p-7 sm:p-8"
              >
                {/* Top */}
                <div className="flex items-start justify-between border-b-2 border-border-secondary pb-5">
                  <span className="border-2 border-border-primary bg-bg-secondary px-2.5 py-1 font-mono text-xs font-bold text-text-primary">
                    {service.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center border-2 border-border-primary bg-bg-secondary text-text-primary transition-colors duration-150 group-hover:bg-brand-primary group-hover:text-brand-ink">
                    <Icon size={20} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="mt-7 font-display text-xl font-bold uppercase tracking-tight text-text-primary sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-3 max-w-lg leading-7 text-text-muted">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="swiss-tag group-hover:border-border-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatIBuild;
