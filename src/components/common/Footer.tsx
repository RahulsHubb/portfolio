import { Mail, ArrowUp, LineSquiggle, GitBranch } from "lucide-react";
import { SOCIAL_MEDIA } from "../../data/projects";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand */}
          <div>
            <a
              href={SOCIAL_MEDIA.LINKED_IN}
              target="_blank"
              rel="noreferrer"
              className="font-display text-xl font-bold uppercase tracking-tight text-text-primary"
            >
              Rahul
              <span className="ml-0.5 inline-block h-2.5 w-2.5 bg-brand-primary" />
            </a>

            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-text-muted">
              Frontend Engineer building scalable web experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={SOCIAL_MEDIA.GIT}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center border-2 border-border-primary bg-bg-card text-text-primary brutal-shadow-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-brand-primary hover:text-brand-ink"
            >
              <GitBranch size={17} />
            </a>

            <a
              href={SOCIAL_MEDIA.LINKED_IN}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center border-2 border-border-primary bg-bg-card text-text-primary brutal-shadow-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-brand-primary hover:text-brand-ink"
            >
              <LineSquiggle size={17} />
            </a>

            <a
              href={`mailto:${SOCIAL_MEDIA.MAIL}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center border-2 border-border-primary bg-bg-card text-text-primary brutal-shadow-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-brand-primary hover:text-brand-ink"
            >
              <Mail size={17} />
            </a>

            <a
              href="#top"
              aria-label="Back to top"
              className="ml-2 flex h-10 w-10 items-center justify-center border-2 border-border-primary bg-brand-primary text-brand-ink brutal-shadow-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <ArrowUp size={17} />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-3 border-t-2 border-border-primary pt-6 font-mono text-xs uppercase tracking-wider sm:flex-row sm:items-center sm:justify-between">
          <p className="text-text-muted">
            © {currentYear} Rahul Dewal. All rights reserved.
          </p>

          <p className="text-text-muted">
            Built with{" "}
            <span className="font-bold text-text-primary">React</span> +{" "}
            <span className="font-bold text-text-primary">TypeScript</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
