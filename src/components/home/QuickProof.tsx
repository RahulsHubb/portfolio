import { motion } from "framer-motion";
import { CORE_TECHNOLOGIES, STATS } from "../../data/projects";

const QuickProof = () => {
  return (
    <section className="relative border-b-2 border-border-primary bg-bg-secondary py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="swiss-kicker">
            <span className="inline-block h-2.5 w-2.5 bg-brand-primary" />
            01 // Quick Proof
          </p>

          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-text-primary sm:text-5xl">
            Experience that translates
            <span className="block text-text-muted">
              into production-ready work.
            </span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className="portfolio-card portfolio-card-hover group p-6"
              >
                <div className="flex items-start justify-between border-b-2 border-border-secondary pb-4">
                  <span className="font-mono text-3xl font-bold text-text-primary">
                    {stat.value}
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center border-2 border-border-primary bg-bg-secondary text-text-primary transition-colors duration-150 group-hover:bg-brand-primary group-hover:text-brand-ink">
                    <Icon size={18} />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-base font-bold uppercase tracking-wide text-text-primary">
                  {stat.label}
                </h3>

                <p className="mt-2 text-sm leading-6 text-text-muted">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Technology Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-12 border-t-2 border-border-primary pt-8"
        >
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
            Core technologies I work with
          </p>

          <div className="flex flex-wrap gap-2.5">
            {CORE_TECHNOLOGIES.map((technology) => (
              <span
                key={technology}
                className="
                  border-2 border-border-primary
                  bg-bg-card
                  px-3.5 py-2
                  font-mono text-xs font-semibold uppercase tracking-wider
                  text-text-primary
                  brutal-shadow-sm
                  transition-all duration-150
                  hover:-translate-x-0.5 hover:-translate-y-0.5
                  hover:bg-brand-primary hover:text-brand-ink
                "
              >
                {technology}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QuickProof;
