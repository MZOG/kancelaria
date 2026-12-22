import { ViewTransition, type ReactNode } from "react";

/**
 * Fades page content on client navigation (Link, router.push).
 * Must wrap each page.tsx, not the layout: layouts persist across
 * navigations, so enter and exit never fire there.
 * Browser Back/Forward do not animate (React skips view transitions on popstate).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
