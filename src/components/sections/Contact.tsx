import { GitBranch, Link2Icon, Mail, PhoneCall, X } from "lucide-react";
import { SOCIAL_MEDIA } from "../../data/projects";

const Contact = () => {
  return (
    <section
      id="contact-form"
      className="border-b-2 border-border-primary bg-bg-primary bg-swiss-grid py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="swiss-kicker justify-center">
            <span className="inline-block h-2.5 w-2.5 bg-brand-primary" />
            Contact
          </p>

          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-text-primary sm:text-5xl">
            Let&apos;s build something
            <span className="mt-2 inline-block border-2 border-border-primary bg-brand-primary px-3 py-0.5 text-brand-ink brutal-shadow-sm">
              worth shipping.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-text-secondary">
            Whether you&apos;re hiring a React developer, looking for frontend
            expertise, or have an interesting product idea, I&apos;d love to
            hear from you.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Left */}
          <div className="flex flex-col justify-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">
              Have a project in mind?
            </p>

            <h3 className="mt-3 font-display text-2xl font-bold uppercase text-text-primary">
              Let&apos;s start a conversation.
            </h3>

            <p className="mt-4 max-w-lg leading-7 text-text-secondary">
              I&apos;m open to frontend opportunities, freelance projects,
              product collaborations, and interesting engineering challenges.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a
                href={`mailto:${SOCIAL_MEDIA.MAIL}`}
                className="portfolio-card portfolio-card-hover flex items-center gap-4 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-border-primary bg-brand-primary text-brand-ink">
                  <Mail size={18} />
                </div>

                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Email
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-text-primary">
                    {SOCIAL_MEDIA.MAIL}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${SOCIAL_MEDIA.PHONE}`}
                className="portfolio-card portfolio-card-hover flex items-center gap-4 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-border-primary bg-brand-primary text-brand-ink">
                  <PhoneCall size={18} />
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Contact No.
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-text-primary">
                    {SOCIAL_MEDIA.PHONE}
                  </p>
                </div>
              </a>
            </div>

            {/* Social */}
            <div className="mt-8 flex gap-3">
              {[
                { href: SOCIAL_MEDIA.GIT, label: "GitHub", Icon: GitBranch },
                {
                  href: SOCIAL_MEDIA.LINKED_IN,
                  label: "LinkedIn",
                  Icon: Link2Icon,
                },
                { href: SOCIAL_MEDIA.X, label: "X", Icon: X },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center border-2 border-border-primary bg-bg-card text-text-primary brutal-shadow-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-brand-primary hover:text-brand-ink"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Right */}
          <form className="portfolio-card p-6 sm:p-8">
            <div className="space-y-5">
              <div>
                <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full border-2 border-border-primary bg-bg-secondary px-4 py-3 text-text-primary outline-none transition placeholder:text-text-subtle focus:bg-bg-card"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full border-2 border-border-primary bg-bg-secondary px-4 py-3 text-text-primary outline-none transition placeholder:text-text-subtle focus:bg-bg-card"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                  Project / Opportunity
                </label>
                <input
                  type="text"
                  placeholder="What can I help you with?"
                  className="w-full border-2 border-border-primary bg-bg-secondary px-4 py-3 text-text-primary outline-none transition placeholder:text-text-subtle focus:bg-bg-card"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me a little about your project..."
                  className="w-full resize-none border-2 border-border-primary bg-bg-secondary px-4 py-3 text-text-primary outline-none transition placeholder:text-text-subtle focus:bg-bg-card"
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Send Message →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
