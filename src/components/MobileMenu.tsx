import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BUSINESS } from "../data/site";
import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import type { Locale } from "../i18n/utils";

interface Props {
  lang: Locale;
  navItems: { label: string; href: string }[];
  toggleHref: string;
}

/**
 * Mobile hamburger + slide-in nav panel. Shown only below the lg breakpoint
 * (the trigger button is hidden on desktop via CSS in the layout).
 */
export default function MobileMenu({ lang, navItems, toggleHref }: Props) {
  const dict = lang === "fr" ? fr : en;
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  // Lock body scroll, wire Esc-to-close, and hide the bottom call bar while open.
  useEffect(() => {
    if (open) {
      document.body.setAttribute("data-menu-open", "");
    } else {
      document.body.removeAttribute("data-menu-open");
    }
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={dict.mobileMenu.openMenu}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/50"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-label={dict.mobileMenu.siteMenu}
              aria-modal="true"
              className="fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-xs flex-col bg-[var(--navy-deep)] p-6 text-white shadow-2xl"
              initial={reduce ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-[var(--font-display)] text-lg font-semibold">
                  {BUSINESS.name}
                </span>
                <button
                  type="button"
                  aria-label={dict.mobileMenu.closeMenu}
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-lg font-medium text-white/90 hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-2 border-t border-white/10 pt-2">
                  <a
                    href={toggleHref}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-lg font-medium text-white/90 hover:bg-white/10 block"
                  >
                    {dict.header.langSwitchLabel}
                  </a>
                </div>
              </nav>

              <a
                href={BUSINESS.phone.href}
                className="btn btn-primary mt-auto w-full"
                onClick={() => setOpen(false)}
              >
                <PhoneIcon />
                {dict.header.call} {BUSINESS.phone.display}
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.58 3.6a1 1 0 0 1-.25 1l-2.23 2.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
