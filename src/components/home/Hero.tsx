import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { SKILLS, CODE_LINES } from "../../data/projects";

const Hero = () => {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden border-b-2 border-border-primary bg-bg-primary bg-swiss-grid text-text-primary"
    >
      {/* Main Content */}
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-20 pt-28 lg:px-8">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* ========================================
              LEFT CONTENT
          ======================================== */}
          <div>
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="
                mb-7 inline-flex items-center gap-2.5
                border-2 border-border-primary
                bg-bg-card
                px-3.5 py-2
                font-mono text-xs font-semibold uppercase tracking-wider
                text-text-primary
                brutal-shadow-sm
              "
            >
              <span className="h-2.5 w-2.5 bg-brand-success" />
              Available for frontend opportunities
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="
                font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight
                sm:text-7xl
                lg:text-[5.25rem]
              "
            >
              Frontend
              <span className="mt-2 inline-block border-2 border-border-primary bg-brand-primary px-3 py-1 text-brand-ink brutal-shadow">
                Engineer
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="
                mt-7 max-w-xl
                border-l-4 border-brand-primary
                pl-5
                text-base leading-7
                text-text-secondary
                sm:text-lg sm:leading-8
              "
            >
              I&apos;m Rahul Dewal, a React developer with 5 years building
              production-grade web apps. I&apos;ve shipped 20+ features used by
              4k+ users. Currently open to Frontend Developer roles with React.
            </motion.p>

            {/* ========================================
                EXPERIENCE METRICS
            ======================================== */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 inline-grid grid-cols-2 border-2 border-border-primary bg-bg-card brutal-shadow-sm"
            >
              <div className="border-r-2 border-border-primary px-5 py-3.5">
                <p className="font-mono text-2xl font-bold text-text-primary sm:text-3xl">
                  5+
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Years Experience
                </p>
              </div>

              <div className="px-5 py-3.5">
                <p className="font-mono text-2xl font-bold text-text-primary sm:text-3xl">
                  React
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Primary Stack
                </p>
              </div>
            </motion.div>

            {/* ========================================
                BUTTONS
            ======================================== */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <a href="#work" className="btn-primary gap-2.5">
                View My Work
                <ArrowRight size={16} />
              </a>

              <a
                href="/Rahul_Dewal_Resume5Years.pdf"
                download
                className="btn-secondary gap-2.5"
              >
                <Download size={16} />
                Download Resume
              </a>
            </motion.div>

            {/* ========================================
                SKILLS
            ======================================== */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-10 flex flex-wrap gap-2"
            >
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="
                    swiss-tag
                    hover:bg-brand-primary
                    hover:text-brand-ink
                  "
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ========================================
              RIGHT CONTENT — SWISS SPECIMEN CODE CARD
          ======================================== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-lg">
              {/* Code Card */}
              <div className="border-2 border-border-primary bg-bg-card brutal-shadow-lg">
                {/* Header */}
                <div className="flex items-center justify-between border-b-2 border-border-primary bg-bg-secondary px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 border border-border-primary bg-brand-primary" />
                    <span className="h-3 w-3 border border-border-primary bg-bg-card" />
                    <span className="h-3 w-3 border border-border-primary bg-brand-success" />
                    <span className="ml-2 font-mono text-xs font-semibold text-text-primary">
                      developer.ts
                    </span>
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
                    SPEC // 01
                  </span>
                </div>

                {/* Code Body */}
                <div className="p-6 font-mono text-sm leading-7">
                  {CODE_LINES.map((line, index) => (
                    <motion.div
                      key={line}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.45 + index * 0.08 }}
                      className="flex text-text-primary"
                    >
                      <span className="mr-5 select-none text-text-subtle">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{line}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Status Bar */}
                <div className="flex items-center justify-between border-t-2 border-border-primary bg-bg-secondary px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 bg-brand-success" />
                    <span className="font-mono text-xs font-medium text-text-secondary">
                      Building production systems
                    </span>
                  </div>

                  <span className="border border-border-primary bg-bg-card px-2 py-0.5 font-mono text-[11px] font-semibold text-text-primary">
                    v2026
                  </span>
                </div>
              </div>

              {/* Offset Swiss Callout */}
              <div
                className="
                  mt-4 inline-flex items-center gap-4
                  border-2 border-border-primary
                  bg-bg-card
                  px-5 py-3.5
                  brutal-shadow-sm
                  sm:absolute sm:-bottom-7 sm:-left-6 sm:mt-0
                "
              >
                <span className="h-8 w-1.5 bg-brand-primary" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    Current focus
                  </p>
                  <p className="font-display text-sm font-bold uppercase tracking-wide text-text-primary">
                    Scalable Frontends
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2.5 border border-border-primary bg-bg-card px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-text-muted md:flex">
        <span>Scroll</span>
        <span className="text-brand-primary">↓</span>
      </div>
    </section>
  );
};

export default Hero;
