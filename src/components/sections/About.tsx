import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { MY_RULES_WORK_WITH } from "../../data/projects";

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b-2 border-border-primary bg-bg-secondary py-24 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <p className="swiss-kicker">
            <span className="inline-block h-2.5 w-2.5 bg-brand-primary" />
            07 // About
          </p>

          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-text-primary sm:text-5xl">
            The engineer behind
            <span className="block text-text-muted">the interfaces.</span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="max-w-2xl border-l-4 border-brand-primary pl-5 font-display text-xl font-bold leading-snug text-text-primary sm:text-2xl">
              I enjoy turning complex product requirements into simple,
              maintainable experiences.
            </p>

            <p className="mt-6 max-w-2xl leading-8 text-text-secondary">
              My work has primarily focused on building React applications,
              reusable UI systems, dynamic workflows, and data-driven
              interfaces. I enjoy working where product requirements, user
              experience, and engineering come together.
            </p>

            <p className="mt-5 max-w-2xl leading-8 text-text-secondary">
              I&apos;m also interested in going deeper into full-stack
              development, strengthening my understanding of backend systems,
              APIs, and application architecture.
            </p>

            {/* Small identity line */}
            <div className="mt-8 inline-flex items-center gap-3 border-2 border-border-primary bg-bg-card px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-primary brutal-shadow-sm">
              <Code2 size={15} className="text-brand-primary" />
              <span>React Developer · Frontend Engineer · Lifelong Learner</span>
            </div>
          </motion.div>

          {/* Right — Swiss Dossier Card */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative"
          >
            <div className="border-2 border-border-primary bg-bg-card brutal-shadow-lg">
              {/* Top bar */}
              <div className="flex items-center justify-between border-b-2 border-border-primary bg-bg-secondary px-6 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 bg-brand-primary" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                    current-focus
                  </span>
                </div>

                <span className="border border-border-primary bg-bg-card px-2 py-0.5 font-mono text-[11px] font-bold text-text-primary">
                  2026
                </span>
              </div>

              {/* Content */}
              <div className="p-7 sm:p-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  Currently
                </p>

                <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-text-primary">
                  Building better frontend systems.
                </h3>

                <p className="mt-3 text-sm leading-7 text-text-secondary">
                  Focused on scalable React applications, maintainable
                  architecture, and improving the complete development
                  experience.
                </p>

                {/* Stack */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {["React", "TypeScript", "JavaScript", "Redux", "Node.js"].map(
                    (technology) => (
                      <span key={technology} className="swiss-tag">
                        {technology}
                      </span>
                    )
                  )}
                </div>

                {/* Direction */}
                <div className="mt-7 border-t-2 border-border-secondary pt-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                    Next direction
                  </p>

                  <div className="mt-2.5 flex items-center justify-between gap-4">
                    <span className="font-display text-sm font-bold uppercase tracking-wide text-text-primary">
                      Deeper full-stack engineering
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-brand-primary"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Principles */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {MY_RULES_WORK_WITH.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <motion.article
                key={principle.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className="portfolio-card portfolio-card-hover group p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center border-2 border-border-primary bg-bg-secondary text-text-primary transition-colors duration-150 group-hover:bg-brand-primary group-hover:text-brand-ink">
                  <Icon size={18} />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-tight text-text-primary">
                  {principle.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-text-muted">
                  {principle.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
