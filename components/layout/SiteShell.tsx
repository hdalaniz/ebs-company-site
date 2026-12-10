import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-warm">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="page-grid" aria-hidden="true" />
      <div className="page-glow" aria-hidden="true" />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 flex flex-1 flex-col outline-none"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
