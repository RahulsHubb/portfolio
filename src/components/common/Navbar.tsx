import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Download, Sun, Moon } from "lucide-react";
import { NAV_LINKS, SOCIAL_MEDIA } from "../../data/projects";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-border-primary bg-bg-primary/95 backdrop-blur-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-3">
            <div
              className="
                flex h-9 w-9 items-center justify-center
                border-2 border-border-primary
                bg-brand-primary
                font-mono text-sm font-bold
                text-brand-ink
                brutal-shadow-sm
                transition-transform duration-150
                group-hover:-translate-x-0.5 group-hover:-translate-y-0.5
              "
            >
              RD
            </div>

            <div className="hidden sm:block">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-text-primary">
                Rahul Dewal
              </p>

              <p className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                Frontend Engineer
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="
                  group relative
                  py-1
                  font-mono text-xs font-semibold uppercase tracking-widest
                  text-text-muted
                  transition-colors duration-150
                  hover:text-text-primary
                "
              >
                {link.label}

                <span
                  className="
                    absolute -bottom-1 left-0
                    h-0.5 w-0
                    bg-brand-primary
                    transition-all duration-150
                    group-hover:w-full
                  "
                />
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="
                flex h-10 w-10 cursor-pointer items-center justify-center
                border-2 border-border-primary
                bg-bg-card
                text-text-primary
                brutal-shadow-sm
                transition-all duration-150
                hover:-translate-x-0.5 hover:-translate-y-0.5
                hover:bg-bg-elevated
              "
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <a
              href="/Rahul_Dewal_Resume5Years.pdf"
              download
              className="
                inline-flex h-10 items-center gap-2
                border-2 border-border-primary
                bg-bg-card
                px-3.5
                font-mono text-xs font-semibold uppercase tracking-wider
                text-text-primary
                brutal-shadow-sm
                transition-all duration-150
                hover:-translate-x-0.5 hover:-translate-y-0.5
                hover:bg-bg-elevated
              "
            >
              <Download size={14} />
              Resume
            </a>

            <a
              href="#contact"
              className="
                inline-flex h-10 items-center gap-1.5
                border-2 border-border-primary
                bg-brand-primary
                px-4
                font-display text-xs font-bold uppercase tracking-wider
                text-brand-ink
                brutal-shadow-sm
                transition-all duration-150
                hover:-translate-x-0.5 hover:-translate-y-0.5
              "
            >
              Let&apos;s Talk
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="
                flex h-10 w-10 cursor-pointer items-center justify-center
                border-2 border-border-primary
                bg-bg-card
                text-text-primary
                brutal-shadow-sm
              "
            >
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            <button
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsOpen((prev) => !prev)}
              className="
                flex h-10 w-10 cursor-pointer items-center justify-center
                border-2 border-border-primary
                bg-bg-card
                text-text-primary
                brutal-shadow-sm
              "
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t-2 border-border-primary bg-bg-primary pb-4 pt-3 md:hidden"
            >
              <div className="space-y-1">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    onClick={() => setIsOpen(false)}
                    className="
                      flex items-center justify-between
                      border border-transparent
                      px-3 py-2.5
                      font-mono text-xs font-semibold uppercase tracking-widest
                      text-text-primary
                      transition-colors
                      hover:border-border-primary
                      hover:bg-bg-card
                    "
                  >
                    <span>{link.label}</span>
                    <span className="text-text-subtle">
                      0{index + 1}
                    </span>
                  </motion.a>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-border-secondary pt-3">
                <a
                  href="/Rahul_Dewal_Resume5Years.pdf"
                  download
                  onClick={() => setIsOpen(false)}
                  className="btn-secondary px-3 py-2.5 text-xs"
                >
                  <Download size={14} className="mr-1.5" />
                  Resume
                </a>

                <a
                  href={`tel:${SOCIAL_MEDIA.PHONE}`}
                  onClick={() => setIsOpen(false)}
                  className="btn-primary px-3 py-2.5 text-xs"
                >
                  Let&apos;s Talk
                  <ArrowUpRight size={14} className="ml-1" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
