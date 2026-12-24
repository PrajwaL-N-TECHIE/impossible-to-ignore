import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

/**
 * Shared reduced-motion check (SSR-safe).
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * High-performance scroll engine.
 * - Writes `--scroll-y`, `--scroll-progress`, `--scroll-vel` directly to CSS custom
 *   properties so progress bars, parallax, sparks, and velocity skew animate purely
 *   on the GPU compositor with ZERO React re-renders per frame.
 * - Caches section `offsetTop` values (updated only on resize / Mutation) to avoid
 *   layout thrashing during scroll.
 * - Only triggers React state updates when `scrolled` (boolean) or `activeSection`
 *   actually changes.
 */
export function useScrollPhysics(sectionIds: readonly string[]) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "top");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;
    let rafId = 0;
    let lastY = window.scrollY;
    let smoothedVel = 0;
    let settleTimer = 0;
    let maxScroll = 0;
    let lastScrolled = lastY > 80;
    let lastActive = sectionIds[0] ?? "top";
    let offsets: { id: string; top: number }[] = [];

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      offsets = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { id, top: el.offsetTop } : null;
        })
        .filter((x): x is { id: string; top: number } => x !== null);
    };

    const update = (isSettle = false) => {
      const y = window.scrollY;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      const rawDelta = y - lastY;
      lastY = y;

      smoothedVel = isSettle ? 0 : Math.max(-2.2, Math.min(2.2, smoothedVel * 0.55 + rawDelta * 0.035));

      root.style.setProperty("--scroll-y", y.toFixed(1));
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
      root.style.setProperty("--scroll-vel", smoothedVel.toFixed(3));

      const isScrolled = y > 80;
      if (isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        setScrolled(isScrolled);
      }

      if (offsets.length) {
        const anchor = y + window.innerHeight * 0.36;
        let current = offsets[0]!.id;
        for (let i = 0; i < offsets.length; i++) {
          if (offsets[i]!.top <= anchor) current = offsets[i]!.id;
        }
        if (current !== lastActive) {
          lastActive = current;
          setActiveSection(current);
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          update(false);
        });
      }
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        if (!rafId) {
          rafId = requestAnimationFrame(() => {
            rafId = 0;
            update(true);
          });
        }
      }, 140);
    };

    let resizeObserver: ResizeObserver | null = null;
    const onResize = () => {
      measure();
      update(true);
    };

    measure();
    update(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        measure();
      });
      resizeObserver.observe(document.body);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
    };
  }, [sectionIds]);

  return { scrolled, activeSection };
}

/**
 * Demand-driven desktop custom cursor: spring-smoothed dot + halo ring.
 * Stops its rAF loop automatically when the pointer settles (0% idle CPU!).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let lastLabel = "";
    let isVisible = false;

    const tick = () => {
      const dx = targetX - ringX;
      const dy = targetY - ringY;
      ringX += dx * 0.2;
      ringY += dy * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest?.<HTMLElement>("[data-cursor]");
      const interactive = target?.closest?.<HTMLElement>("a, button");
      const nextLabel = cursorTarget?.dataset["cursor"] || (interactive ? "•" : "");
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }

      scheduleTick();
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded = label.length > 1;
  const isHovering = label.length > 0;

  return (
    <div
      className={`custom-cursor${visible ? " custom-cursor--visible" : ""}${pressed ? " custom-cursor--pressed" : ""}`}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`custom-cursor__ring${isExpanded ? " custom-cursor__ring--label" : isHovering ? " custom-cursor__ring--hover" : ""}`}
      >
        {isExpanded && <span className="custom-cursor__label">{label}</span>}
      </div>
      <div ref={dotRef} className={`custom-cursor__dot${isExpanded ? " custom-cursor__dot--hidden" : ""}`} />
    </div>
  );
}

/**
 * Tactile film-grain overlay (uses lightweight CSS pattern instead of expensive SVG turbulence filter).
 */
export function GrainOverlay() {
  return <div className="grain-overlay" aria-hidden="true" />;
}

/**
 * Floating right-side waypoint rail (desktop).
 * Fill bar is driven purely via `--scroll-progress` CSS custom property (0 re-renders).
 */
export function ScrollRail({
  items,
  activeId,
}: {
  items: readonly { id: string; label: string }[];
  activeId: string;
}) {
  return (
    <nav className="scroll-rail" aria-label="Page sections">
      <div className="scroll-rail__track" aria-hidden="true">
        <div className="scroll-rail__fill" />
      </div>
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={isActive ? "scroll-rail__item scroll-rail__item--active" : "scroll-rail__item"}
            aria-current={isActive ? "location" : undefined}
            data-cursor="JUMP"
          >
            <span className="scroll-rail__label">{item.label}</span>
            <span className="scroll-rail__dot" aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}

/**
 * Infinite kinetic marquee ribbon that subtly skews with scroll velocity.
 */
export function VelocityMarquee({
  items,
  variant = "dark",
  reverse = false,
  skew = true,
  className = "",
}: {
  items: readonly string[];
  variant?: "dark" | "acid" | "amber";
  reverse?: boolean;
  skew?: boolean;
  className?: string;
}) {
  const repeated = [...items, ...items];

  return (
    <div
      className={`ticker ticker--${variant}${reverse ? " ticker--reverse" : ""}${skew ? " ticker--velocity-skew" : ""}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <div className="ticker__track">
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {repeated.map((text, idx) => (
              <span className="ticker__chunk" key={`${copy}-${idx}`}>
                <span>{text}</span>
                <span className="ticker__sep">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 3D perspective tilt + dynamic cursor-tracking spotlight glare wrapper.
 * Automatically disabled on touch / reduced-motion devices.
 */
export function TiltCard({
  children,
  className = "",
  maxTilt = 6,
  glare = true,
  style,
  cursorLabel,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  style?: CSSProperties;
  cursorLabel?: string;
} & React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef(0);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;
      el.style.setProperty("--tilt-x", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--spot-x", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--spot-y", `${(py * 100).toFixed(1)}%`);
      el.dataset["tilting"] = "true";
    });
  };

  const handleLeave = () => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    delete el.dataset["tilting"];
  };

  return (
    <div
      ref={ref}
      className={`tilt-card${glare ? " tilt-card--glare" : ""}${className ? ` ${className}` : ""}`}
      style={style}
      data-cursor={cursorLabel}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
      {glare && <span className="tilt-card__glare" aria-hidden="true" />}
    </div>
  );
}

/**
 * Magnetic pull wrapper for tactile buttons and CTAs.
 */
export function MagneticWrap({
  children,
  strength = 0.24,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    el.style.transition = "transform 110ms cubic-bezier(.22, 1, .36, 1)";
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
    el.style.transition = "transform 420ms cubic-bezier(.34, 1.56, .64, 1)";
  };

  return (
    <div
      ref={ref}
      className={`magnetic-wrap${className ? ` ${className}` : ""}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </div>
  );
}

/**
 * Subtle cursor-following ambient spotlight glow inside dark sections.
 */
export function CursorAura({ color = "amber" }: { color?: "amber" | "acid" }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || !window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) {
      return;
    }

    let rafId = 0;
    const onMove = (e: PointerEvent) => {
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const rect = parent.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * 100;
        const y = ((clientY - rect.top) / rect.height) * 100;
        el.style.setProperty("--aura-x", `${x.toFixed(1)}%`);
        el.style.setProperty("--aura-y", `${y.toFixed(1)}%`);
        el.style.opacity = "1";
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      el.style.opacity = "0";
    };

    parent.addEventListener("pointermove", onMove, { passive: true });
    parent.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(rafId);
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} className={`cursor-aura cursor-aura--${color}`} aria-hidden="true" />;
}
