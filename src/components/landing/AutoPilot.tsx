import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Motor de "avanço automático" partilhado pelas secções interactivas.
 *
 * - Arranca sozinho e avança por tempo enquanto a secção está visível.
 * - Ao primeiro clique a pessoa assume o controlo (modo manual) e o timer pára.
 * - `resume()` devolve o controlo ao modo automático.
 * - Nunca avança com `prefers-reduced-motion`.
 */
export const useAutoPilot = ({
  length,
  interval = 5200,
  startIndex = 0,
}: {
  length: number;
  interval?: number;
  startIndex?: number;
}) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15%" });
  const [index, setIndex] = useState(startIndex);
  const [auto, setAuto] = useState(true);

  const running = auto && !reduceMotion && inView && length > 1;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % length);
    }, interval);
    return () => window.clearInterval(id);
  }, [running, length, interval]);

  const select = useCallback((next: number) => {
    setAuto(false);
    setIndex(next);
  }, []);

  const resume = useCallback(() => setAuto(true), []);

  return {
    ref,
    index,
    select,
    resume,
    /** Modo automático efectivamente a correr (visível + sem reduced motion). */
    auto: running,
    /** O utilizador assumiu o controlo. */
    manual: !auto,
    inView,
  };
};

export const AutoPilotControl = ({
  auto,
  onResume,
  className,
  autoLabel = "Modo auto",
  manualLabel = "Modo manual",
}: {
  auto: boolean;
  onResume?: () => void;
  className?: string;
  autoLabel?: string;
  manualLabel?: string;
}) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1 text-[9px] tracking-[0.18em] uppercase transition-colors duration-500",
      auto
        ? "border-primary/25 bg-primary/[0.06] text-primary/80"
        : "border-border/60 bg-card/50 text-foreground/45",
      className
    )}
  >
    <span className="relative flex h-1.5 w-1.5 shrink-0">
      {auto && (
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60" />
      )}
      <span
        className={cn(
          "relative inline-flex h-1.5 w-1.5 rounded-full",
          auto ? "bg-primary" : "bg-secondary"
        )}
      />
    </span>
    {auto ? autoLabel : manualLabel}
    {!auto && onResume && (
      <button
        type="button"
        onClick={onResume}
        className="inline-flex items-center gap-1 text-primary/80 transition-colors hover:text-primary"
        aria-label="Voltar ao modo automático"
      >
        <RotateCcw className="w-2.5 h-2.5" />
        Retomar
      </button>
    )}
  </span>
);

/** Barra de 1px que mostra o tempo até ao próximo avanço automático. */
export const AutoPilotBar = ({
  auto,
  cycleKey,
  interval,
  className,
}: {
  auto: boolean;
  cycleKey: string | number;
  interval: number;
  className?: string;
}) => {
  if (!auto) return null;

  return (
    <div
      aria-hidden
      className={cn("relative h-px w-full overflow-hidden bg-border/40", className)}
    >
      <motion.span
        key={`${cycleKey}-${auto}`}
        className="absolute inset-y-0 left-0 bg-primary/70"
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: interval / 1000, ease: "linear" }}
      />
    </div>
  );
};
