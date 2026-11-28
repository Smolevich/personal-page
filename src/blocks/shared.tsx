import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import type { PageData } from "../lib/types";

// "**text**" marks the words a block highlights; everything else is plain text.
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? <b key={i}>{part.slice(2, -2)}</b> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

export const plain = (text: string) => text.replace(/\*\*/g, "");

export function Heading({ kicker, title }: { kicker?: string; title?: string }) {
  return (
    <>
      {kicker && <div className="kicker">{kicker}</div>}
      {title && (
        <h2 className="h2">
          <Rich text={title} />
        </h2>
      )}
    </>
  );
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

const COMPANY_COLORS = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)", "var(--c6)"];

// One colour per employer, shared by the timeline bars and the stack dots.
export function companyColors(data: PageData): Map<string, string> {
  return new Map((data.work ?? []).map((job, i) => [job.name, COMPANY_COLORS[i % COMPANY_COLORS.length]]));
}

export function assetUrl(path: string): string {
  return /^(https?:)?\/\//.test(path) || path.startsWith("data:") ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

// Animations start only when the figure scrolls into view and never on the server.
export function useInView<T extends Element>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, seen];
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Plate({ fig, title, readout, children }: { fig: string; title?: string; readout?: string; children: ReactNode }) {
  return (
    <div className="plate">
      <span className="corner fig">{fig}</span>
      {title && <span className="corner title">{title}</span>}
      {children}
      {readout && (
        <span className="corner read" aria-live="polite">
          {readout}
        </span>
      )}
    </div>
  );
}
