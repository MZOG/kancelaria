"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Logo } from "@/components/logo";
import { contact, navigation } from "@/lib/site";

const subscribe = () => () => {};
const useIsClient = () => useSyncExternalStore(subscribe, () => true, () => false);

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const isClient = useIsClient();

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const toggle = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = panel.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
      toggle?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-background">
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
          <Logo />
        </Link>

        <nav aria-label="Główna" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[15px]">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="nav-link"
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/kontakt"
                className="button button-outline-gold"
                aria-current={isActive(pathname, "/kontakt") ? "page" : undefined}
              >
                Kontakt
              </Link>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 flex h-11 items-center gap-3 px-2 lg:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(true)}
        >
          <span className="text-[15px]">Menu</span>
          <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">
            <path d="M0 1h22M0 13h22" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div className="fixed inset-0 z-50 lg:hidden" key="menu">
                <motion.div
                  className="absolute inset-0 bg-black/60"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={close}
                  aria-hidden="true"
                />
                <motion.div
                  ref={panelRef}
                  id={panelId}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu"
                  className="absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col border-l border-line bg-background px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                >
                  <div className="flex h-12 items-center justify-end">
                    <button
                      type="button"
                      data-autofocus=""
                      className="-mr-2 flex h-11 items-center gap-3 px-2"
                      onClick={close}
                    >
                      <span className="text-[15px]">Zamknij</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                  </div>

                  <nav aria-label="Główna" className="mt-6">
                    <ul className="flex flex-col">
                      {[
                        { href: "/", label: "Strona główna" },
                        ...navigation,
                        { href: "/kontakt", label: "Kontakt" },
                      ].map((item) => (
                        <li key={item.href} className="border-b border-line">
                          <Link
                            href={item.href}
                            onClick={close}
                            className="mobile-link block py-4 font-serif text-2xl"
                            aria-current={
                              (item.href === "/" ? pathname === "/" : isActive(pathname, item.href))
                                ? "page"
                                : undefined
                            }
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="mt-auto space-y-1 pt-8 text-muted">
                    <p>
                      <a href={contact.emailHref} className="hover:text-foreground">
                        {contact.email}
                      </a>
                    </p>
                    <p>
                      <a href={contact.phoneHref} className="hover:text-foreground">
                        {contact.phone}
                      </a>
                    </p>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </header>
  );
}
