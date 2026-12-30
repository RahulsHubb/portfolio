import { motion } from "framer-motion";
import { ENGINEER_APPROACHES } from "../../data/projects";

const EngineeringApproach = () => {
  return (
    <section
      id="approach"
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
            04 // Engineering Approach
          </p>

          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-text-primary sm:text-5xl">
            I don&apos;t just write code.
            <span className="block text-text-muted">
              I think about the system behind it.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            My approach focuses on solving the right problem first, then
            building software that remains reliable as the product grows.
          </p>
        </motion.div>

        {/* Swiss Modular Grid */}
        <div className="mt-14 grid gap-0.5 border-2 border-border-primary bg-border-primary brutal-shadow-lg md:grid-cols-2">
          {ENGINEER_APPROACHES.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className="group bg-bg-card p-8 transition-colors duration-150 hover:bg-bg-elevated sm:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm font-bold text-brand-primary">
                    [{item.number}]
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center border-2 border-border-primary bg-bg-secondary text-text-primary transition-colors duration-150 group-hover:bg-brand-primary group-hover:text-brand-ink">
                    <Icon size={19} />
                  </div>
                </div>

                <h3 className="mt-10 font-display text-xl font-bold uppercase tracking-tight text-text-primary sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-md leading-7 text-text-muted">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Engineering Principles */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-12 flex flex-wrap items-center gap-3 border-t-2 border-border-primary pt-8"
        >
          {[
            "Clean Architecture",
            "Reusable Components",
            "Predictable State",
            "Performance",
            "Responsive UX",
            "Code Quality",
          ].map((principle) => (
            <span
              key={principle}
              className="border border-border-primary bg-bg-card px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-primary"
            >
              {principle}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default EngineeringApproach;
