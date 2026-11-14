import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Micro-visuais SVG reutilizados pelas secções da landing.
 * Todos respeitam `prefers-reduced-motion`.
 */

export const ProgressRing = ({
  value,
  size = 88,
  stroke = 3,
  className,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  className?: string;
  children?: ReactNode;
}) => {
  const reduceMotion = useReducedMotion();
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("relative", className)} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth={stroke}
          opacity={0.7}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - (clamped / 100) * circ }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
};

export const EqBars = ({ count = 5, className = "" }: { count?: number; className?: string }) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("flex items-end gap-[3px] h-5", className)} aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const peak = 18 - Math.abs(i - (count - 1) / 2) * 3;
        return (
          <motion.span
            key={i}
            className="w-[3px] rounded-full bg-primary/70"
            animate={
              reduceMotion
                ? { height: 8 }
                : { height: [5, peak, 7, peak * 0.7, 5] }
            }
            transition={{
              duration: 1.8 + i * 0.15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.08,
            }}
          />
        );
      })}
    </div>
  );
};

export const DotMatrix = ({
  cols = 9,
  rows = 4,
  className = "",
}: {
  cols?: number;
  rows?: number;
  className?: string;
}) => {
  const reduceMotion = useReducedMotion();
  const total = cols * rows;

  return (
    <div
      className={cn("grid gap-[6px]", className)}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden
    >
      {Array.from({ length: total }).map((_, i) => (
        <motion.span
          key={i}
          className="block aspect-square rounded-full bg-primary/40"
          animate={
            reduceMotion
              ? { opacity: 0.25 }
              : { opacity: [0.12, 0.5, 0.12], scale: [0.85, 1, 0.85] }
          }
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: ((i * 7) % total) * 0.045,
          }}
        />
      ))}
    </div>
  );
};

export const OrbitRings = ({ className = "" }: { className?: string }) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("pointer-events-none", className)} aria-hidden>
      <motion.div
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border border-dashed border-primary/25"
      />
      <motion.div
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[12%] rounded-full border border-primary/20"
      >
        <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-secondary shadow-[0_0_10px_hsl(var(--secondary)/0.8)]" />
      </motion.div>
      <motion.div
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[26%] rounded-full border border-primary/15"
      >
        <span className="absolute top-1/2 -right-[2.5px] h-1 w-1 -translate-y-1/2 rounded-full bg-primary" />
      </motion.div>
    </div>
  );
};

export const SparkLine = ({
  points,
  className = "",
  height = 44,
}: {
  points: number[];
  className?: string;
  height?: number;
}) => {
  const reduceMotion = useReducedMotion();
  const w = 100;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = max - min || 1;
  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = height - 4 - ((p - min) / span) * (height - 10);
    return [x, y] as const;
  });
  const d = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${d} L${w},${height} L0,${height} Z`;
  const id = `spark-${points.join("-").replace(/\./g, "")}`;

  return (
    <svg
      viewBox={`0 0 ${w} ${height}`}
      preserveAspectRatio="none"
      className={cn("w-full", className)}
      style={{ height }}
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.25" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill={`url(#${id})`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: reduceMotion ? 0 : 1.2, delay: 0.3 }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth={1.4}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: false }}
        transition={{ duration: reduceMotion ? 0 : 1.6, ease: "easeInOut" }}
      />
    </svg>
  );
};

/** Grelha decorativa com brilho que percorre a página. */
export const GridField = ({ className = "" }: { className?: string }) => (
  <div
    aria-hidden
    className={cn(
      "pointer-events-none absolute inset-0 opacity-[0.18]",
      "[background-image:linear-gradient(hsl(var(--primary)/0.35)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.35)_1px,transparent_1px)]",
      "[background-size:56px_56px]",
      "[mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_75%)]",
      className
    )}
  />
);
