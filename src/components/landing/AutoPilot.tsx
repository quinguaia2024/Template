import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MousePointerClick, RotateCcw } from "lucide-react";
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
  enabled = true,
}: {
  length: number;
  interval?: number;
  startIndex?: number;
  /** Permite condicionar o timer (ex.: só depois de a resposta terminar). */
  enabled?: boolean;
}) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15%" });
  const [index, setIndex] = useState(startIndex);
  const [autoMode, setAutoMode] = useState(true);

  const mode: "auto" | "manual" = autoMode ? "auto" : "manual";
  const running = autoMode && !reduceMotion && inView && enabled && length > 1;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % length);
    }, interval);
    return () => window.clearInterval(id);
  }, [running, length, interval]);

  const select = useCallback((next: number) => {
    setAutoMode(false);
    setIndex(next);
  }, []);

  const hold = useCallback(() => setAutoMode(false), []);

  const resume = useCallback(() => setAutoMode(true), []);

  return {
    ref,
    index,
    select,
    hold,
    resume,
    mode,
    /** Timer efectivamente a correr (visível, modo auto e sem reduced motion). */
    running,
    inView,
    reduced: Boolean(reduceMotion),
  };
};

export const AutoPilotControl = ({
  mode,
  running,
  onResume,
  className,
  autoLabel = "Modo auto",
  manualLabel = "Modo manual",
}: {
  mode: "auto" | "manual";
  running: boolean;
  onResume?: () => void;
  className?: string;
  autoLabel?: string;
  manualLabel?: string;
}) => {
  const auto = mode === "auto";
  const resumable = !auto && Boolean(onResume);

  const chipClass = cn(
    "inline-flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1.5 text-[9px] tracking-[0.18em] uppercase transition-colors duration-500",
    auto
      ? "border-primary/25 bg-primary/[0.06] text-primary/80"
      : "border-border/60 bg-card/50 text-foreground/45",
    resumable && "hover:border-primary/35 hover:text-primary/80",
    className
  );

  const content = (
    <>
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        {auto && running && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60" />
        )}
        <span
          className={cn(
            "relative inline-flex h-1.5 w-1.5 rounded-full",
            auto ? "bg-primary" : "bg-secondary"
          )}
        />
      </span>
      {auto ? (
        autoLabel
      ) : (
        <span className="hidden sm:inline">{manualLabel}</span>
      )}
      {resumable && (
        <span className="inline-flex items-center gap-1 text-primary/80">
          <RotateCcw className="w-2.5 h-2.5" />
          Retomar
        </span>
      )}
    </>
  );

  if (resumable) {
    return (
      <button
        type="button"
        onClick={onResume}
        className={chipClass}
        aria-label="Voltar ao modo automático"
        title="Voltar ao modo automático"
      >
        {content}
      </button>
    );
  }

  return <span className={chipClass}>{content}</span>;
};

/** Barra de 1px que mostra o tempo até ao próximo avanço automático. */
export const AutoPilotBar = ({
  running,
  cycleKey,
  interval,
  className,
}: {
  running: boolean;
  cycleKey: string | number;
  interval: number;
  className?: string;
}) => {
  if (!running) return null;

  return (
    <div
      aria-hidden
      className={cn("relative h-px w-full overflow-hidden bg-border/40", className)}
    >
      <motion.span
        key={cycleKey}
        className="absolute inset-y-0 left-0 bg-primary/70"
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: interval / 1000, ease: "linear" }}
      />
    </div>
  );
};

/**
 * Dica curta que explica o funcionamento automático/manual.
 * Repetida nas secções interactivas para que a interacção seja sempre previsível.
 */
export const AutoPilotHint = ({
  children = "Avança sozinho. Clica para explorar ao teu ritmo.",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => (
  <p
    className={cn(
      "mt-3 flex items-start gap-1.5 text-[10px] font-light leading-relaxed text-foreground/50",
      className
    )}
  >
    <MousePointerClick aria-hidden className="mt-px h-3 w-3 shrink-0 text-primary/60" />
    <span>{children}</span>
  </p>
);
