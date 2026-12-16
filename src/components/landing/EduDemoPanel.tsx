import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ListChecks, RotateCcw, ArrowUpRight, Sparkles } from "lucide-react";
import EduRig from "./EduRig";
import { AutoPilotBar, AutoPilotControl, useAutoPilot } from "./AutoPilot";

type Demo = {
  id: string;
  subject: string;
  question: string;
  answer: string;
  steps: string[];
  minutes: number;
};

const DEMOS: Demo[] = [
  {
    id: "mat",
    subject: "Matemática",
    question: "Não entendi as equações do 2.º grau.",
    answer:
      "Vamos por partes: identificas a, b e c, calculas o discriminante Δ = b² − 4ac e aplicas a fórmula resolvente. Queres ver com números?",
    steps: ["Identificar a, b e c", "Calcular o discriminante", "Aplicar a fórmula resolvente"],
    minutes: 12,
  },
  {
    id: "logica",
    subject: "Lógica de Programação",
    question: "O que é uma variável, afinal?",
    answer:
      "Uma variável é um nome que guarda um valor. Como uma caixa com etiqueta: “idade” guarda 16. O valor muda, o nome fica. Em pseudocódigo: idade ← 16.",
    steps: ["Ver o pseudocódigo", "Trocar o valor guardado", "Prever o resultado de 3 instruções"],
    minutes: 9,
  },
  {
    id: "prog",
    subject: "Programação",
    question: "Porque é que o meu ciclo nunca termina?",
    answer:
      "O ciclo nunca termina porque a condição nunca fica falsa. Se while (i < 10) não altera i, i fica igual para sempre. Usa for: junta inicialização, condição e incremento.",
    steps: ["Identificar a condição de paragem", "Ver o que muda dentro do ciclo", "Reescrever com for"],
    minutes: 10,
  },
  {
    id: "ingles",
    subject: "Inglês",
    question: "Quando uso present perfect e não past simple?",
    answer:
      "Past simple quando dizes quando aconteceu: I watched it yesterday. Present perfect quando o momento não importa: I have watched it.",
    steps: ["Marcadores temporais", "Completar 5 frases", "Escrever 2 frases"],
    minutes: 15,
  },
];

type Phase = "idle" | "thinking" | "typing" | "done";

/** Tempo de leitura da resposta antes de passar à dúvida seguinte. */
const DEMO_INTERVAL = 6000;

const EduDemoPanel = () => {
  const reduceMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [typed, setTyped] = useState("");
  const thinkTimer = useRef<number | undefined>();
  const typeTimer = useRef<number | undefined>();

  const { ref, index, select, hold, resume, mode, running, inView } = useAutoPilot({
    length: DEMOS.length,
    interval: DEMO_INTERVAL,
    enabled: phase === "done",
  });

  const active = DEMOS[index] ?? DEMOS[0];

  useEffect(() => {
    if (!inView) return;

    window.clearTimeout(thinkTimer.current);
    window.clearInterval(typeTimer.current);

    if (reduceMotion) {
      setTyped(active.answer);
      setPhase("done");
      return;
    }

    setTyped("");
    setPhase("thinking");

    const words = active.answer.split(" ");

    thinkTimer.current = window.setTimeout(() => {
      setPhase("typing");
      let i = 0;
      typeTimer.current = window.setInterval(() => {
        i += 1;
        setTyped(words.slice(0, i).join(" "));
        if (i >= words.length) {
          window.clearInterval(typeTimer.current);
          setPhase("done");
        }
      }, 42);
    }, 700);

    return () => {
      window.clearTimeout(thinkTimer.current);
      window.clearInterval(typeTimer.current);
    };
  }, [inView, active.id, run, reduceMotion, active.answer]);

  // Mantém a última linha da resposta visível dentro da janela de conversa.
  useEffect(() => {
    const el = scrollRef.current;
    const inner = el?.firstElementChild;
    if (!el || !inner) return;

    const pin = () => {
      el.scrollTop = el.scrollHeight;
    };

    pin();
    const observer = new ResizeObserver(pin);
    observer.observe(inner);

    return () => observer.disconnect();
  }, []);

  const replay = () => {
    hold();
    setPhase("idle");
    setTyped("");
    setRun((value) => value + 1);
  };

  const choose = (next: number) => {
    select(next);
    setPhase("idle");
    setTyped("");
    setRun((value) => value + 1);
  };

  const status =
    phase === "thinking" ? "a pensar" : phase === "typing" ? "a escrever" : "online";

  return (
    <div ref={ref} className="relative">
      {/* halo */}
      <div className="absolute -inset-6 rounded-[2rem] bg-primary/5 blur-2xl pointer-events-none" />

      <div className="relative rounded-2xl border border-border/60 bg-card/80 backdrop-blur-xl overflow-hidden shadow-[0_30px_80px_-40px_hsl(var(--primary)/0.45)]">
        {/* top glow line */}
        <div className="absolute top-0 left-0 right-0 h-px glow-line" />

        {/* header */}
        <div className="flex items-center justify-between gap-3 px-4 md:px-5 py-3.5 border-b border-border/40">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 md:w-10 md:h-10 shrink-0">
              <EduRig
                mood={phase === "typing" || phase === "thinking" ? "talking" : "attentive"}
                className="w-full"
              />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.28em] uppercase text-foreground/80 font-light">
                EDU
              </p>
              <p className="flex items-center gap-1.5 text-[10px] font-light text-foreground/40">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                {status}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1.5 text-[9px] tracking-[0.18em] uppercase font-light text-foreground/50 hover:text-primary hover:border-primary/40 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Repetir
          </button>
        </div>

        {/* conversation */}
        <div
          ref={scrollRef}
          className="h-[380px] md:h-[360px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex min-h-full flex-col justify-end gap-3 px-4 md:px-5 py-4 md:py-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="space-y-3"
              >
                {/* aluno */}
                <div className="flex justify-end">
                  <div className="max-w-[88%] rounded-2xl rounded-br-md border border-primary/20 bg-primary/10 px-3.5 py-2.5">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-primary/80 mb-1">
                      {active.subject}
                    </p>
                    <p className="text-xs md:text-[13px] font-light leading-relaxed text-foreground">
                      {active.question}
                    </p>
                  </div>
                </div>

                {/* edu */}
                <div className="flex justify-start">
                  <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-border/50 bg-background/60 px-3.5 py-2.5">
                    <span className="block text-[9px] tracking-[0.2em] uppercase text-primary mb-1">
                      EDU
                    </span>

                    {phase === "thinking" ? (
                      <div className="flex items-center gap-1 py-1.5" aria-label="O EDU está a pensar">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-primary/60"
                            animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
                            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                          />
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs md:text-[13px] font-light leading-relaxed text-foreground/80">
                        {typed}
                        {phase === "typing" && (
                          <span className="inline-block w-[2px] h-3 align-middle bg-primary ml-0.5 animate-pulse" />
                        )}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* próximo passo */}
            <AnimatePresence mode="wait">
              {phase === "done" ? (
                <motion.div
                  key="steps"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-xl border border-primary/15 bg-primary/[0.04] p-3"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[9px] tracking-[0.2em] uppercase text-primary/80">
                      <ListChecks className="w-3 h-3" />
                      Próximo passo
                    </span>
                    <span className="text-[9px] font-light text-foreground/40 tabular-nums">
                      ~{active.minutes} min
                    </span>
                  </div>
                  <ol className="space-y-1.5">
                    {active.steps.map((step, i) => (
                      <motion.li
                        key={step}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.12 }}
                        className="flex items-start gap-2"
                      >
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-primary/25 bg-primary/10 text-[8px] text-primary tabular-nums">
                          {i + 1}
                        </span>
                        <span className="text-[11px] md:text-xs font-light text-foreground/65 leading-relaxed">
                          {step}
                        </span>
                      </motion.li>
                    ))}
                  </ol>
                </motion.div>
              ) : (
                <motion.div
                  key="pending"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="min-h-[116px] rounded-xl border border-dashed border-border/50 p-3"
                >
                  <span className="text-[9px] tracking-[0.2em] uppercase text-foreground/25">
                    Próximo passo
                  </span>
                  <div className="mt-3 space-y-2.5">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="h-2 rounded-full bg-border/40"
                        style={{ width: `${78 - i * 14}%` }}
                        animate={{ opacity: [0.25, 0.55, 0.25] }}
                        transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* pickers */}
        {running ? (
          <AutoPilotBar
            running={running}
            cycleKey={index}
            interval={DEMO_INTERVAL}
          />
        ) : (
          <div className="h-px bg-border/40" />
        )}
        <div className="px-4 md:px-5 py-3.5 bg-background/30">
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <span className="inline-flex items-center gap-2 text-[9px] tracking-[0.22em] uppercase text-foreground/40">
              <Sparkles className="w-3 h-3 text-primary/60" />
              Experimenta outra dúvida
            </span>
            <AutoPilotControl mode={mode} running={running} onResume={resume} />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {DEMOS.map((demo, i) => {
              const isActive = i === index;
              return (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => choose(i)}
                  aria-pressed={isActive}
                  className={`group flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-all duration-300 ${
                    isActive
                      ? "border-primary/40 bg-primary/10 text-foreground"
                      : "border-border/50 bg-card/40 text-foreground/55 hover:border-primary/25 hover:text-foreground/80"
                  }`}
                >
                  <span className="text-[10px] md:text-[11px] font-light leading-tight">
                    {demo.subject}
                  </span>
                  <ArrowUpRight
                    className={`w-3 h-3 shrink-0 transition-all ${
                      isActive ? "text-primary" : "text-foreground/30 group-hover:text-primary/70"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-[9px] font-light text-foreground/35">
            Demonstração com respostas pré-definidas. Na plataforma, o EDU responde a
            qualquer dúvida da disciplina.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EduDemoPanel;
