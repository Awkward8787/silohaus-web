import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from "react";

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  id?: string;
};

/** Once-only scroll reveal. Content stays in the DOM and accessible before it animates. */
export function Reveal({ children, className = "", delay = 0, as, id }: RevealProps) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      el.dataset.revealed = "true";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.revealed = "true";
            io.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} id={id} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Measures the active item inside a segmented control / tab list for a gliding indicator. */
export function useGlide(
  containerRef: RefObject<HTMLElement | null>,
  activeSelector: string,
  deps: unknown[],
): { x: number; y: number; w: number; h: number; ready: boolean } {
  const [box, setBox] = useState({ x: 0, y: 0, w: 0, h: 0, ready: false });
  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const measure = () => {
      const active = root.querySelector<HTMLElement>(activeSelector);
      if (!active) return;
      setBox({ x: active.offsetLeft, y: active.offsetTop, w: active.offsetWidth, h: active.offsetHeight, ready: true });
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(root);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => ro?.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return box;
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glide = useGlide(ref, '[aria-pressed="true"]', [value]);
  return (
    <div role="group" aria-label={label} className="sh-segment-group" ref={ref}>
      <span
        className="sh-segment-pill"
        aria-hidden="true"
        data-ready={glide.ready}
        style={{ width: glide.w, transform: `translate3d(${glide.x}px, 0, 0)` }}
      />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className="sh-segment-btn"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** Rolling-digit price. The real label is exposed once to assistive tech; the reels are decorative. */
export function RollingPrice({ label, className = "" }: { label: string; className?: string }) {
  const chars = [...label];
  return (
    <span className={`roll-price ${className}`}>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="roll-price-visual">
        {chars.map((ch, i) => {
          if (!/\d/.test(ch)) {
            return (
              <span key={`c${i}-${ch}`} className="roll-char">
                {ch}
              </span>
            );
          }
          const d = Number(ch);
          return (
            <span key={`d${i}`} className="roll-digit">
              <span className="roll-strip" style={{ transform: `translate3d(0, ${-d * 10}%, 0)` }}>
                {DIGITS.map((n) => (
                  <span key={n} className="roll-cell">
                    {n}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

/** Smooth height accordion (grid-template-rows 0fr -> 1fr). Collapsed content stays in the DOM. */
export function AccordionItem({
  question,
  answer,
  expanded,
  onToggle,
  as: Wrapper = "div",
}: {
  question: string;
  answer: string;
  expanded: boolean;
  onToggle: () => void;
  as?: "div" | "article";
}) {
  const W = Wrapper as ElementType;
  return (
    <W className="acc-item" data-open={expanded}>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={onToggle}
        className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent py-4 text-left text-base font-medium text-sh-ink"
      >
        <span>{question}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          className="mi-plus-icon shrink-0 text-sh-muted"
        >
          <path d="M9 3.5V14.5M3.5 9H14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div className="acc-panel">
        <div className="acc-panel-inner">
          <p className="pb-5 pr-8 text-sm leading-relaxed text-sh-secondary">{answer}</p>
        </div>
      </div>
    </W>
  );
}

/** Cursor-following spotlight on the hero background (fine pointers, motion allowed). */
export function useSpotlight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof window.matchMedia !== "function" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      tx = event.clientX - rect.left;
      ty = event.clientY - rect.top;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--mx", `${tx}px`);
        el.style.setProperty("--my", `${ty}px`);
        el.dataset.spot = "on";
      });
    };
    const onLeave = () => {
      el.dataset.spot = "off";
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}

export type { ReactPointerEvent };
