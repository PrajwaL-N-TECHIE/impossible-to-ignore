import { useEffect, useId, useRef } from "react";
import { prefersReducedMotion } from "./MotionEffects";

/**
 * Ultra-smooth, GPU-friendly HTML5 Canvas snowfall overlay.
 * - 3 depth layers (tiny distant flakes, mid drifting flakes, soft bokeh flakes)
 * - Organic sinusoidal wind sway + subtle pointer breeze parallax
 * - Automatically pauses when the tab is hidden or prefers-reduced-motion is set
 * - Zero React re-renders after mount
 */
export function SnowfallCanvas({ density = 1 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let windTarget = 0;
    let wind = 0;
    let paused = document.hidden;

    interface Flake {
      x: number;
      y: number;
      r: number;
      vy: number;
      vx: number;
      driftAmp: number;
      driftFreq: number;
      phase: number;
      alpha: number;
      layer: 0 | 1 | 2;
      twinkle: number;
    }

    let flakes: Flake[] = [];

    const makeFlake = (randomY: boolean): Flake => {
      const roll = Math.random();
      const layer: 0 | 1 | 2 = roll < 0.56 ? 0 : roll < 0.88 ? 1 : 2;
      const r =
        layer === 0
          ? 0.9 + Math.random() * 1.15
          : layer === 1
            ? 1.9 + Math.random() * 1.8
            : 3.6 + Math.random() * 2.8;
      const vy =
        layer === 0
          ? 0.35 + Math.random() * 0.45
          : layer === 1
            ? 0.72 + Math.random() * 0.85
            : 1.15 + Math.random() * 1.15;
      return {
        x: Math.random() * (width + 40) - 20,
        y: randomY ? Math.random() * height : -12 - Math.random() * 80,
        r,
        vy,
        vx: (Math.random() - 0.5) * 0.25,
        driftAmp: layer === 0 ? 0.28 : layer === 1 ? 0.65 : 1.15,
        driftFreq: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        alpha:
          layer === 0
            ? 0.32 + Math.random() * 0.28
            : layer === 1
              ? 0.58 + Math.random() * 0.3
              : 0.42 + Math.random() * 0.32,
        layer,
        twinkle: Math.random() * Math.PI * 2,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const baseCount = width < 640 ? 48 : width < 1100 ? 78 : 112;
      const target = Math.max(24, Math.round(baseCount * density));
      if (flakes.length < target) {
        while (flakes.length < target) flakes.push(makeFlake(true));
      } else if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      }
    };

    let t = 0;
    const render = () => {
      if (paused) {
        rafId = 0;
        return;
      }
      t += 1;
      wind += (windTarget - wind) * 0.03;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]!;
        const sway = Math.sin(t * f.driftFreq + f.phase) * f.driftAmp;
        f.x += f.vx + sway + wind * (0.35 + f.layer * 0.42);
        f.y += f.vy;

        if (f.y > height + 16) {
          f.y = -12 - Math.random() * 24;
          f.x = Math.random() * (width + 40) - 20;
        }
        if (f.x > width + 24) f.x = -20;
        else if (f.x < -24) f.x = width + 20;

        const alphaPulse = f.alpha * (0.86 + 0.14 * Math.sin(t * 0.03 + f.twinkle));

        if (f.layer === 2) {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.9);
          grad.addColorStop(0, `rgba(255, 252, 244, ${alphaPulse.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(255, 250, 240, ${(alphaPulse * 0.48).toFixed(3)})`);
          grad.addColorStop(1, "rgba(255, 250, 240, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255, 253, 248, ${alphaPulse.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      windTarget = ((e.clientX / Math.max(1, width)) - 0.5) * 1.15;
    };

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused && !rafId) rafId = requestAnimationFrame(render);
    };

    resize();
    rafId = requestAnimationFrame(render);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
}

/**
 * Draped warm fairy lights string hung beneath the Dynamic Island header
 * or across the top of the footer. Twinkles smoothly using compositor-only opacity/scale.
 */
export function StringLights({
  count = 16,
  className = "",
  variant = "header",
}: {
  count?: number;
  className?: string;
  variant?: "header" | "footer";
}) {
  const bulbs = Array.from({ length: count }, (_, i) => {
    const progress = count > 1 ? i / (count - 1) : 0.5;
    const x = 4 + progress * 92;
    // Gentle catenary drape between 3 anchor points
    const sag = Math.sin(progress * Math.PI * (variant === "header" ? 3 : 4));
    const y = variant === "header" ? 4 + Math.abs(sag) * 16 : 3 + Math.abs(sag) * 14;
    const tone = i % 5 === 0 ? "gold" : i % 7 === 0 ? "warm-red" : "amber";
    return {
      key: i,
      left: `${x.toFixed(2)}%`,
      top: `${y.toFixed(1)}px`,
      delay: `${((i * 0.37) % 2.8).toFixed(2)}s`,
      duration: `${(1.8 + ((i * 0.29) % 1.6)).toFixed(2)}s`,
      tone,
    };
  });

  const wirePath =
    variant === "header"
      ? "M0,2 Q166,24 333,4 Q500,24 666,4 Q833,24 1000,2"
      : "M0,2 Q125,20 250,3 Q375,20 500,3 Q625,20 750,3 Q875,20 1000,2";

  return (
    <div
      className={`xmas-lights xmas-lights--${variant}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <svg className="xmas-lights__wire" viewBox="0 0 1000 28" preserveAspectRatio="none">
        <path
          d={wirePath}
          fill="none"
          stroke="rgba(34, 24, 18, 0.85)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      {bulbs.map((b) => (
        <span
          key={b.key}
          className={`xmas-bulb xmas-bulb--${b.tone}`}
          style={{
            left: b.left,
            top: b.top,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        >
          <span className="xmas-bulb__cap" />
          <span className="xmas-bulb__glow" />
        </span>
      ))}
    </div>
  );
}

/**
 * Lush sculpted snow cap for the top of the Dynamic Island pill header.
 */
export function HeaderSnowCap() {
  return (
    <svg
      className="xmas-header-snow"
      viewBox="0 0 1200 28"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="snowGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F5F8FF" />
          <stop offset="100%" stopColor="#DCE6F5" />
        </linearGradient>
      </defs>
      <path
        d="M36,24 C22,24 14,16 26,11 C40,5 70,9 92,7 C124,4 156,1 196,6 C230,10 262,2 308,6 C348,9 384,3 428,6 C474,9 514,2 562,6 C608,9 648,3 692,7 C736,10 780,2 826,6 C870,9 908,4 950,6 C996,9 1036,3 1084,7 C1118,10 1152,6 1172,11 C1186,15 1178,24 1164,24 C1132,24 1126,15 1094,18 C1058,21 1052,27 1018,22 C982,17 952,24 912,20 C874,16 842,26 802,21 C760,16 728,25 688,20 C642,14 606,25 562,20 C518,15 478,26 436,20 C394,14 352,26 308,20 C264,14 232,24 190,20 C148,16 120,26 84,21 C62,18 48,24 36,24 Z"
        fill="url(#snowGrad)"
      />
      <path
        d="M42,14 C82,9 124,11 162,7 M264,8 C312,5 362,10 416,7 M524,7 C582,4 636,10 698,8 M792,8 C852,5 910,10 976,7 M1052,8 C1094,6 1132,10 1162,13"
        fill="none"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Plush red-and-white Santa hat SVG used on the header left edge and the hero "S".
 */
export function SantaHat({ className = "" }: { className?: string }) {
  const uid = useId();
  const redId = `${uid}-red`;
  const furId = `${uid}-fur`;
  const pomId = `${uid}-pom`;

  return (
    <svg
      className={`xmas-santa-hat${className ? ` ${className}` : ""}`}
      viewBox="0 0 120 100"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={redId} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FF3D47" />
          <stop offset="58%" stopColor="#D61322" />
          <stop offset="100%" stopColor="#8A0714" />
        </radialGradient>
        <radialGradient id={furId} cx="42%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#EFF4FC" />
          <stop offset="100%" stopColor="#CBD7EC" />
        </radialGradient>
        <radialGradient id={pomId} cx="38%" cy="32%" r="66%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F0F4FB" />
          <stop offset="100%" stopColor="#C4D1E8" />
        </radialGradient>
      </defs>
      {/* Main bent cap */}
      <path
        d="M22,66 C26,28 54,10 80,14 C99,17 107,34 103,56 C96,52 90,44 82,36 C74,28 58,34 52,58 L22,66 Z"
        fill={`url(#${redId})`}
      />
      {/* Soft shadow fold */}
      <path
        d="M46,56 C55,29 74,22 86,28 C72,30 62,40 56,57 Z"
        fill="rgba(90, 0, 12, 0.28)"
      />
      {/* Plush highlight */}
      <path
        d="M36,42 C44,24 60,16 74,17"
        stroke="rgba(255, 196, 196, 0.55)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Fluffy brim */}
      <path
        d="M14,68 C14,56 26,51 36,55 C44,49 58,49 66,55 C76,50 92,54 94,65 C96,75 84,82 72,78 C60,82 44,82 32,78 C20,81 14,76 14,68 Z"
        fill={`url(#${furId})`}
        stroke="rgba(165, 182, 210, 0.45)"
        strokeWidth="1.2"
      />
      {/* Dangling pom-pom */}
      <circle
        cx="103"
        cy="60"
        r="12"
        fill={`url(#${pomId})`}
        stroke="rgba(165, 182, 210, 0.45)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Festive holly leaves, shiny red berries & candy cane for the header right corner.
 */
export function CandyHolly({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`xmas-candy-holly${className ? ` ${className}` : ""}`}
      viewBox="0 0 110 100"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="caneBase" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E6EDF8" />
          <stop offset="42%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D3DCEF" />
        </linearGradient>
        <linearGradient id="hollyLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#358E3C" />
          <stop offset="55%" stopColor="#1B6524" />
          <stop offset="100%" stopColor="#0E3E16" />
        </linearGradient>
        <radialGradient id="berryRed" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FF5A62" />
          <stop offset="55%" stopColor="#D10F1E" />
          <stop offset="100%" stopColor="#7C0510" />
        </radialGradient>
      </defs>
      {/* Candy cane curved body */}
      <g transform="rotate(24 68 48)">
        <path
          d="M58,86 L58,34 C58,18 82,18 82,34 L82,42"
          stroke="url(#caneBase)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M58,86 L58,34 C58,18 82,18 82,34 L82,42"
          stroke="#D71928"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="7 11"
        />
        <path
          d="M55,84 L55,34 C55,22 72,20 79,27"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      {/* Left holly leaf */}
      <path
        d="M44,50 C34,38 22,42 10,36 C16,47 12,56 8,64 C20,62 28,68 38,60 Z"
        fill="url(#hollyLeaf)"
        stroke="#0A2B0E"
        strokeWidth="1"
      />
      {/* Top holly leaf */}
      <path
        d="M46,48 C38,34 44,22 40,10 C50,18 59,15 68,14 C64,25 68,34 58,46 Z"
        fill="url(#hollyLeaf)"
        stroke="#0A2B0E"
        strokeWidth="1"
      />
      {/* Right holly leaf */}
      <path
        d="M50,52 C62,48 72,56 84,54 C76,63 78,72 80,80 C68,75 58,78 48,66 Z"
        fill="url(#hollyLeaf)"
        stroke="#0A2B0E"
        strokeWidth="1"
      />
      {/* Glossy red berries */}
      <circle cx="44" cy="54" r="7.5" fill="url(#berryRed)" />
      <circle cx="56" cy="52" r="7.5" fill="url(#berryRed)" />
      <circle cx="49" cy="64" r="7.5" fill="url(#berryRed)" />
      <circle cx="42" cy="51.5" r="2" fill="rgba(255,255,255,0.75)" />
      <circle cx="54" cy="49.5" r="2" fill="rgba(255,255,255,0.75)" />
      <circle cx="47" cy="61.5" r="2" fill="rgba(255,255,255,0.75)" />
    </svg>
  );
}

/**
 * Graceful glowing fairy light garland sweeping across the top-right corner
 * of the luxury obsidian Christmas footer/CTA section.
 */
export function FooterCornerLights() {
  const bulbs = [
    { left: "10%", top: "14px", delay: "0.1s", dur: "2.1s" },
    { left: "26%", top: "24px", delay: "0.7s", dur: "2.5s" },
    { left: "44%", top: "26px", delay: "1.3s", dur: "1.9s" },
    { left: "62%", top: "20px", delay: "0.4s", dur: "2.6s" },
    { left: "80%", top: "11px", delay: "1.1s", dur: "2.2s" },
  ];

  return (
    <div className="xmas-corner-lights" aria-hidden="true">
      <svg className="xmas-corner-lights__wire" viewBox="0 0 360 44" preserveAspectRatio="none">
        <path
          d="M0,4 Q150,42 360,2"
          fill="none"
          stroke="rgba(68, 48, 28, 0.72)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="xmas-bulb xmas-bulb--gold"
          style={{
            left: b.left,
            top: b.top,
            animationDelay: b.delay,
            animationDuration: b.dur,
          }}
        >
          <span className="xmas-bulb__glow" />
        </span>
      ))}
    </div>
  );
}

/**
 * Fluffy snow mound cap that rests neatly on top of the hero amber CTA button.
 */
export function ButtonSnowCap() {
  return (
    <svg
      className="xmas-btn-snow"
      viewBox="0 0 140 24"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M4,20 C0,18 4,9 16,10 C22,3 38,2 48,7 C58,2 72,5 80,11 C88,12 94,16 90,20 C76,20 68,14 54,18 C40,22 26,15 14,19 C9,21 6,21 4,20 Z"
        fill="#FFFFFF"
      />
      <path
        d="M12,15 C24,11 36,12 46,10 C56,8 68,12 80,15"
        fill="none"
        stroke="#E4ECF8"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
