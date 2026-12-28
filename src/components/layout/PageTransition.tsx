"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { HeroField } from "@/components/home/HeroField";

type Ctx = { go: (href: string) => void };
const TransitionContext = createContext<Ctx>({ go: () => {} });
export const usePageTransition = () => useContext(TransitionContext);

/** Hero-backdrop page veil: the exact hero dot field + crimson bloom sweeps down from the top, the route swaps, then it carries on down and out. */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const veil = useRef<HTMLDivElement>(null);
  const [veiled, setVeiled] = useState(false);
  const fromPath = useRef(pathname);

  useEffect(() => {
    if (!veil.current || !veiled || pathname === fromPath.current) return;
    window.scrollTo(0, 0);
    gsap.to(veil.current, {
      yPercent: 100,
      duration: 0.55,
      ease: "expo.inOut",
      overwrite: true,
      onComplete: () => setVeiled(false),
    });
  }, [pathname, veiled]);

  const go = useCallback(
    (href: string) => {
      const target = href.split("#")[0].split("?")[0] || "/";
      if (target === pathname || prefersReducedMotion() || veiled) {
        router.push(href);
        return;
      }
      fromPath.current = pathname;
      setVeiled(true);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!veil.current) return router.push(href);
          gsap.fromTo(
            veil.current,
            { yPercent: -100 },
            {
              yPercent: 0,
              duration: 0.45,
              ease: "expo.out",
              overwrite: true,
              onComplete: () => router.push(href),
            },
          );
        }),
      );
    },
    [pathname, router, veiled],
  );

  return (
    <TransitionContext.Provider value={{ go }}>
      {children}
      {veiled && (
        <div
          ref={veil}
          aria-hidden="true"
          className="pointer-events-auto fixed inset-0 z-[200] overflow-hidden bg-bg will-change-transform"
        >
          <HeroField className="!-z-0" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -bottom-[1px] h-28 translate-y-full bg-gradient-to-b from-bg to-transparent"
          />
        </div>
      )}
    </TransitionContext.Provider>
  );
}


type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
};

/** Internal link that plays the page-transition wipe. External links render normally. */
export function TLink({ href, children, onClick, ...rest }: Props) {
  const { go } = usePageTransition();
  const external = /^(https?:|mailto:|tel:)/.test(href);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (href.startsWith("#")) return;
    e.preventDefault();
    go(href);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
