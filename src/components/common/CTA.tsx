import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { SOCIAL_MEDIA } from "../../data/projects";

const CTA = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b-2 border-border-primary bg-bg-primary bg-swiss-grid py-24 sm:py-28"
    >
      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
        <div className="border-2 border-border-primary bg-bg-card p-8 text-center brutal-shadow-lg sm:p-14">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 border-2 border-border-primary bg-bg-secondary px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-text-primary"
          >
            <span className="h-2 w-2 bg-brand-primary" />
            Have a project in mind?
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-bold uppercase tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
          >
            Let&apos;s build something
            <span className="mt-2 inline-block border-2 border-border-primary bg-brand-primary px-3 py-0.5 text-brand-ink brutal-shadow-sm">
              meaningful.
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8"
          >
            Whether you&apos;re hiring a React developer, building a new
            product, or looking for frontend expertise, I&apos;d love to hear
            what you&apos;re working on.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <a href={`mailto:${SOCIAL_MEDIA.MAIL}`} className="btn-primary gap-2.5">
              <Mail size={16} />
              Start a Conversation
            </a>

            <a href={`tel:${SOCIAL_MEDIA.PHONE}`} className="btn-secondary gap-2.5">
              Contact Me
              <ArrowUpRight size={16} />
            </a>
          </motion.div>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="mt-8 inline-flex items-center justify-center gap-2.5 font-mono text-xs font-medium uppercase tracking-wider text-text-muted"
          >
            <span className="h-2.5 w-2.5 bg-brand-success" />
            Open to frontend opportunities &amp; freelance projects
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
