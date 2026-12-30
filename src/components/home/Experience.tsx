import { motion } from "framer-motion";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "../../data/projects";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b-2 border-border-primary bg-bg-secondary py-24 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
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
            05 // Experience &amp; Growth
          </p>

          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-text-primary sm:text-5xl">
            Growing through
            <span className="block text-text-muted">
              increasingly complex problems.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            My experience has evolved from building interfaces to owning complex
            frontend workflows and contributing to production systems.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Timeline Spine */}
          <div className="absolute left-[7px] top-3 hidden h-[calc(100%-24px)] w-0.5 bg-border-primary sm:block" />

          <div className="space-y-10">
            {EXPERIENCE.map((experience, index) => (
              <motion.article
                key={experience.company}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="relative sm:pl-12"
              >
                {/* Timeline Square Node */}
                <div className="absolute left-0 top-6 hidden sm:block">
                  <div
                    className={`h-4 w-4 border-2 border-border-primary ${
                      experience.current ? "bg-brand-primary" : "bg-bg-card"
                    }`}
                  />
                </div>

                <div className="portfolio-card p-7 sm:p-9">
                  {/* Top */}
                  <div className="flex flex-col gap-4 border-b-2 border-border-secondary pb-6 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="border-2 border-border-primary bg-bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-text-primary">
                          {experience.type}
                        </span>

                        {experience.current && (
                          <span className="inline-flex items-center gap-1.5 border-2 border-border-primary bg-brand-primary px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-ink">
                            <span className="h-1.5 w-1.5 bg-brand-ink" />
                            Current Role
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-text-primary">
                        {experience.role}
                      </h3>

                      <p className="mt-1 font-mono text-sm font-semibold text-text-secondary">
                        {experience.company}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start border-2 border-border-primary bg-bg-secondary px-3 py-1.5 font-mono text-xs font-semibold text-text-primary">
                      <CalendarDays size={14} />
                      {experience.period}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-6 max-w-3xl leading-7 text-text-secondary">
                    {experience.description}
                  </p>

                  {/* Achievements */}
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {experience.achievements.map((achievement) => (
                      <div
                        key={achievement}
                        className="flex items-start gap-3 border border-border-primary bg-bg-secondary p-4"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-primary" />
                        <span className="text-sm leading-6 text-text-secondary">
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <span key={technology} className="swiss-tag">
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Resume */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-12 sm:pl-12"
        >
          <a
            href="/Rahul_Dewal_Resume5Years.pdf"
            download
            className="btn-secondary gap-2 px-5 py-3 text-xs"
          >
            View full resume
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
