import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Users,
  PenLine,
  Clock,
  ArrowRight,
  Check,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { FadeUp, RevealLine } from "./ScrollAnimations";
import { ProgressRing } from "./MicroVisuals";

const STORAGE_KEY = "edu:guides:v1";

/**
 * Guias curtos com conteúdo real e aplicável.
 * TODO(conteúdo): quando existirem páginas/PDF completos, ligar cada cartão ao recurso final.
 */
const guides = [
  {
    id: "aluno",
    label: "Para o aluno",
    icon: GraduationCap,
    title: "Como estudar 20 minutos por dia com o EDU",
    readTime: "3 min",
    steps: [
      "Abre o plano do dia e faz a primeira tarefa sugerida — não escolhas ao acaso.",
      "Quando não entenderes, escreve a dúvida em linguagem simples; o EDU reformula.",
      "Erra à vontade: o exercício errado volta como revisão nos dias seguintes.",
      "No fim da semana, vê o progresso por disciplina e escolhe o tópico mais fraco.",
    ],
  },
  {
    id: "encarregado",
    label: "Para o encarregado",
    icon: Users,
    title: "Como ler os alertas sem transformar isso em vigilância",
    readTime: "3 min",
    steps: [
      "Verde significa ritmo normal: não é preciso intervir nem perguntar todos os dias.",
      "Amarelo é um aviso precoce — pergunte o que está difícil, não porque não estudou.",
      "Vermelho pede conversa com o professor ou o tutor, não castigo.",
      "Use o resumo semanal para elogiar esforço e constância, não só notas.",
    ],
  },
  {
    id: "professor",
    label: "Para o professor",
    icon: PenLine,
    title: "Preparar a primeira turma em quatro passos",
    readTime: "4 min",
    steps: [
      "Carregue o material da unidade atual — o EDU usa-o como base das explicações.",
      "Defina uma meta semanal realista para a turma, não o programa inteiro.",
      "Antes do teste, consulte os tópicos com mais erros e prepare uma revisão de 10 minutos.",
      "No fim do período, compare o painel com a sua perceção da turma e ajuste.",
    ],
  },
];

const emptyState = () =>
  guides.reduce<Record<string, boolean[]>>((acc, guide) => {
    acc[guide.id] = guide.steps.map(() => false);
    return acc;
  }, {});

const GuidesSection = () => {
  const [progress, setProgress] = useState<Record<string, boolean[]>>(emptyState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Record<string, boolean[]>;
      setProgress((prev) => {
        const merged = { ...prev };
        for (const guide of guides) {
          const saved = parsed[guide.id];
          if (Array.isArray(saved) && saved.length === guide.steps.length) {
            merged[guide.id] = saved.map(Boolean);
          }
        }
        return merged;
      });
    } catch {
      /* noop */
    }
  }, []);

  const persist = (next: Record<string, boolean[]>) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* noop */
    }
  };

  const toggle = (guideId: string, index: number) => {
    setProgress((prev) => {
      const next = { ...prev, [guideId]: [...prev[guideId]] };
      next[guideId][index] = !next[guideId][index];
      persist(next);
      return next;
    });
  };

  const reset = () => {
    const next = emptyState();
    persist(next);
    setProgress(next);
  };

  const { done, total } = useMemo(() => {
    const values = guides.flatMap((guide) => progress[guide.id] ?? []);
    return { done: values.filter(Boolean).length, total: values.length };
  }, [progress]);

  return (
    <section id="recursos" className="relative py-20 md:py-32 overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 mesh-bg opacity-40" />

      <div className="relative z-10 px-5 md:px-8 max-w-7xl mx-auto">
        <FadeUp>
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-px w-10 bg-primary origin-left"
            />
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-light">
              Guias rápidos
            </span>
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-8 md:mb-10">
          <FadeUp delay={0.1}>
            <h2 className="text-[clamp(1.5rem,6vw,3.5rem)] leading-[1.05] font-thin tracking-[-0.02em]">
              Começar bem vale mais do que começar cedo
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-sm md:text-base font-light text-foreground/70 leading-relaxed max-w-xl">
              Marca os passos à medida que os cumpres — é assim que a plataforma
              mede o progresso. Aqui podes experimentar o gesto.
            </p>
          </FadeUp>
        </div>

        {/* barra de progresso global */}
        <FadeUp delay={0.12}>
          <div className="flex items-center gap-4 rounded-2xl border border-border/50 bg-card/60 px-4 md:px-6 py-3.5 mb-4 md:mb-5">
            <ProgressRing value={(done / total) * 100} size={46} stroke={3}>
              <span className="text-[9px] tabular-nums text-foreground/70">
                {done}
              </span>
            </ProgressRing>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] tracking-[0.22em] uppercase text-foreground/50">
                Passos cumpridos
              </p>
              <div className="mt-1.5 h-1 rounded-full bg-border/50 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  animate={{ width: `${(done / total) * 100}%` }}
                  transition={{ type: "spring", stiffness: 200, damping: 28 }}
                />
              </div>
            </div>
            <span className="text-[10px] tabular-nums text-foreground/45">
              {done}/{total}
            </span>
            <button
              type="button"
              onClick={reset}
              disabled={done === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1.5 text-[9px] tracking-[0.18em] uppercase text-foreground/45 transition-colors hover:text-primary hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none"
            >
              <RotateCcw className="w-3 h-3" />
              Limpar
            </button>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-3 md:gap-4">
          {guides.map((guide, i) => {
            const checks = progress[guide.id] ?? guide.steps.map(() => false);
            const guideDone = checks.filter(Boolean).length;
            const complete = guideDone === guide.steps.length;

            return (
              <FadeUp key={guide.id} delay={i * 0.08}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className={`relative h-full flex flex-col rounded-2xl border p-5 md:p-6 transition-colors duration-500 ${
                    complete
                      ? "border-primary/40 bg-primary/[0.06]"
                      : "border-border/50 bg-card"
                  }`}
                >
                  {complete && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute -top-2 right-4 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[8px] tracking-[0.18em] uppercase text-primary-foreground"
                    >
                      <Sparkles className="w-2.5 h-2.5" />
                      Concluído
                    </motion.span>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
                      <guide.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] tabular-nums text-foreground/35">
                        {guideDone}/{guide.steps.length}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.15em] uppercase text-foreground/40 font-light">
                        <Clock className="w-3 h-3" />
                        {guide.readTime}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] tracking-[0.25em] uppercase text-primary/70 font-light mb-2">
                    {guide.label}
                  </span>
                  <h3 className="text-base md:text-lg font-light leading-snug mb-4">
                    {guide.title}
                  </h3>

                  <ul className="space-y-2 flex-1">
                    {guide.steps.map((step, idx) => {
                      const checked = checks[idx];
                      return (
                        <li key={step}>
                          <button
                            type="button"
                            onClick={() => toggle(guide.id, idx)}
                            aria-pressed={checked}
                            className="group flex w-full items-start gap-2.5 rounded-lg px-1.5 py-1 text-left transition-colors hover:bg-primary/[0.04]"
                          >
                            <motion.span
                              animate={
                                checked
                                  ? { scale: [1, 1.25, 1], borderColor: "hsl(var(--primary))" }
                                  : { scale: 1 }
                              }
                              transition={{ duration: 0.28 }}
                              className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border transition-colors ${
                                checked
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border/70 text-transparent group-hover:border-primary/50"
                              }`}
                            >
                              <Check className="w-2.5 h-2.5" strokeWidth={3} />
                            </motion.span>
                            <span
                              className={`text-[11px] md:text-xs font-light leading-relaxed transition-colors ${
                                checked
                                  ? "text-foreground/40 line-through decoration-primary/30"
                                  : "text-foreground/65"
                              }`}
                            >
                              {step}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <AnimatePresence>
                    {complete && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-3 border-t border-primary/15 text-[10px] font-light text-primary/80"
                      >
                        Guia concluído. O próximo passo já está na plataforma.
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {!complete && (
                    <p className="mt-4 pt-3 border-t border-border/40 text-[10px] font-light text-foreground/40">
                      Versão completa por publicar.
                    </p>
                  )}
                </motion.article>
              </FadeUp>
            );
          })}
        </div>

        <FadeUp>
          <div className="mt-6 md:mt-8 flex items-center justify-center">
            <a
              href="#faq"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase font-light text-foreground/60 hover:text-primary transition-colors group"
            >
              Ver perguntas frequentes
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </FadeUp>

        <RevealLine className="mt-12 md:mt-16" />
      </div>
    </section>
  );
};

export default GuidesSection;
