// src/components/Reveal.tsx
import { useEffect, useRef, useState } from "react";
import type { ElementType, PropsWithChildren, CSSProperties } from "react";

/** Varian animasi yang tersedia */
type Variant =
  | "fade"
  | "fade-up"
  | "fade-down"
  | "slide-left"
  | "slide-right"
  | "zoom";

/** Props komponen Reveal */
interface RevealProps extends PropsWithChildren {
  as?: ElementType;       // pembungkus: div/section/ul, dll
  className?: string;     // class tambahan
  variant?: Variant;      // jenis animasi
  delay?: number;         // delay ms
  once?: boolean;         // hanya animasi sekali
  threshold?: number;     // 0..1 berapa persen terlihat
  duration?: number;      // durasi ms (default 900)
  distance?: number;      // jarak gerak px (default 16)
  easing?: string;        // easing CSS cubic-bezier (default easeOutCubic)
  blur?: number;          // blur px saat hidden (default 6)
}

export default function Reveal({
  as: Tag = "div",
  className = "",
  variant = "fade-up",
  delay = 0,
  once = true,
  threshold = 0.15,
  duration = 900,
  distance = 16,
  easing = "cubic-bezier(0.22, 1, 0.36, 1)", // easeOutCubic
  blur = 6,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) io.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold]);

  // transform awal (state hidden) per varian
  const hiddenTransform = (() => {
    switch (variant) {
      case "fade-up":
        return `translate3d(0, ${distance}px, 0)`;
      case "fade-down":
        return `translate3d(0, -${distance}px, 0)`;
      case "slide-left":
        return `translate3d(${distance}px, 0, 0)`;
      case "slide-right":
        return `translate3d(-${distance}px, 0, 0)`;
      case "zoom":
        return "scale(0.96)";
      case "fade":
      default:
        return "none";
    }
  })();

  const hiddenStyle: CSSProperties = {
    opacity: 0,
    transform: hiddenTransform,
    filter: blur ? `blur(${blur}px)` : "none",
  };

  const shownStyle: CSSProperties = {
    opacity: 1,
    transform: "none",
    filter: "blur(0px)",
  };

  const baseStyle: CSSProperties = {
    willChange: "opacity, transform, filter",
    transitionProperty: "opacity, transform, filter",
    transitionTimingFunction: easing,
    transitionDuration: `${duration}ms`,
    transitionDelay: `${delay}ms`,
  };

  // Respect prefers-reduced-motion
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ⬇⬇ FIX: union type, boleh undefined saat reduced motion
  const style: CSSProperties | undefined = reducedMotion
    ? undefined
    : {
        ...baseStyle,
        ...(visible ? shownStyle : hiddenStyle),
      };

  return (
    <Tag ref={ref as any} className={className} style={style}>
      {children}
    </Tag>
  );
}
