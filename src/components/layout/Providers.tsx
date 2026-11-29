"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { SmoothScroll } from "@/lib/lenis";
import { PageTransition } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Cursor } from "@/components/ui/Brand";
import { Fx } from "@/components/ui/Fx";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { QuickContact } from "@/components/layout/QuickContact";

export function Providers({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      <SmoothScroll>
        <PageTransition>
          <Preloader />
          <Navbar />
          <main id="main">{children}</main>
          {footer}
          <ScrollProgress />
          <QuickContact />
          <Fx />
          <Cursor />
        </PageTransition>
      </SmoothScroll>
    </ThemeProvider>
  );
}
