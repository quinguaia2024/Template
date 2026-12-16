import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Sigma,
  Languages,
  FlaskConical,
  Calculator,
  Cpu,
  Wrench,
  BookOpen,
  ArrowRight,
  Clock,
  ChevronRight,
} from "lucide-react";
import { FadeUp, RevealLine } from "./ScrollAnimations";
import { GridField, OrbitRings } from "./MicroVisuals";
import { AutoPilotBar, AutoPilotControl, AutoPilotHint, useAutoPilot } from "./AutoPilot";

/**
 * TODO(conteúdo): validar com o produto a lista oficial de disciplinas, níveis e tópicos.
 * "Disponível" = já visível no dashboard; "em preparação" = roadmap, sem data prometida.
 */
const available = [
  {
    id: "prog",
    icon: Code2,
    title: "Programação",
    desc: "Do primeiro algoritmo à construção de programas completos, com exercícios corrigidos passo a passo.",
    topics: ["Variáveis e tipos", "Condições e ciclos", "Funções", "Estruturas de dados"],
  },
  {
    id: "logica",
    icon: Cpu,
    title: "Lógica de Programação",
    desc: "Variáveis, condições, ciclos e decomposição de problemas — a base que serve todas as linguagens.",
    topics: ["Algoritmos", "Decomposição", "Fluxogramas", "Testes de mesa"],
  },
  {
    id: "mat",
    icon: Sigma,
    title: "Matemática",
    desc: "Álgebra, funções e resolução de problemas, com revisão automática dos tópicos onde há mais erros.",
    topics: ["Álgebra", "Funções", "Equações do 2.º grau", "Geometria"],
  },
  {
    id: "discreta",
    icon: Calculator,
    title: "Matemática Discreta",
    desc: "Lógica, conjuntos, relações e combinatória — o apoio típico dos cursos técnicos e de informática.",
    topics: ["Lógica", "Conjuntos", "Relações", "Combinatória"],
  },
  {
    id: "ingles",
    icon: Languages,
    title: "Inglês",
    desc: "Vocabulário técnico e compreensão de textos, com prática adaptada ao nível do aluno.",
    topics: ["Vocabulário técnico", "Leitura", "Gramática", "Escrita"],
  },
  {
    id: "ciencias",
    icon: FlaskConical,
    title: "Ciências",
    desc: "Conceitos e fenómenos explicados com exemplos do quotidiano antes de avançar para a formulação.",
    topics: ["Método científico", "Matéria e energia", "Seres vivos", "Terra e ambiente"],
  },
];

const planned = [
  { icon: FlaskConical, title: "Física" },
  { icon: FlaskConical, title: "Química" },
  { icon: BookOpen, title: "Língua Portuguesa" },
  { icon: Calculator, title: "Contabilidade e Gestão" },
  { icon: Cpu, title: "Eletricidade e Eletrónica" },
  { icon: Wrench, title: "Mecânica" },
];

const DISCIPLINES_INTERVAL = 6000;

const DisciplinesSection = () => {
  const { ref, index, select, resume, mode, running } = useAutoPilot({
    length: available.length,
    interval: DISCIPLINES_INTERVAL,
  });
  const active = available[index] ?? available[0];

  return (
    <section id="disciplinas" className="relative py-20 md:py-32 overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 geometric-bg opacity-60" />
      <GridField className="opacity-[0.1]" />

      <div className="relative z-10 px-5 md:px-8 max-w-7xl mx-auto">
        <FadeUp>
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-px w-10 bg-primary origin-left"
            />
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-light">
              Disciplinas
            </span>
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-10 md:mb-14">
          <FadeUp delay={0.1}>
            <h2 className="text-[clamp(1.5rem,6vw,3.5rem)] leading-[1.05] font-thin tracking-[-0.02em]">
              O que já se pode estudar com o EDU
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-sm md:text-base font-light text-foreground/70 leading-relaxed max-w-xl">
              Escolhe uma disciplina e vê a trilha que o EDU usa para explicar,
              treinar e revisar. É a mesma estrutura que encontras na plataforma.
            </p>
            <AutoPilotHint>
              As disciplinas passam sozinhas. Clica numa para explorar ao teu ritmo.
            </AutoPilotHint>
          </FadeUp>
        </div>

        {/* Console de disciplinas */}
        <FadeUp delay={0.1}>
          <div
            ref={ref}
            className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-4 md:px-6 py-3">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-[9px] tracking-[0.28em] uppercase text-foreground/50">
                  Catálogo EDU
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-[9px] tracking-[0.2em] uppercase text-foreground/30">
                  06 disciplinas ativas
                </span>
                <AutoPilotControl mode={mode} running={running} onResume={resume} />
              </div>
            </div>
            {running ? (
              <AutoPilotBar
                running={running}
                cycleKey={index}
                interval={DISCIPLINES_INTERVAL}
              />
            ) : (
              <div className="h-px bg-border/40" />
            )}

            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              {/* lista */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-px bg-border/30 border-b lg:border-b-0 lg:border-r border-border/30">
                {available.map((item, i) => {
                  const isActive = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => select(i)}
                      aria-pressed={isActive}
                      className={`relative group flex items-center gap-3 px-4 py-3.5 text-left transition-colors duration-300 ${
                        isActive ? "bg-primary/10" : "bg-card/80 hover:bg-primary/5"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="disc-active"
                          className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors ${
                          isActive
                            ? "border-primary/30 bg-primary/15"
                            : "border-border/50 bg-background/40 group-hover:border-primary/20"
                        }`}
                      >
                        <item.icon
                          className={`w-4 h-4 ${isActive ? "text-primary" : "text-foreground/45"}`}
                        />
                      </span>
                      <span
                        className={`flex-1 text-[11px] md:text-xs font-light leading-tight ${
                          isActive ? "text-foreground" : "text-foreground/60"
                        }`}
                      >
                        {item.title}
                      </span>
                      <ChevronRight
                        className={`hidden lg:block w-3.5 h-3.5 transition-all ${
                          isActive
                            ? "text-primary translate-x-0"
                            : "text-foreground/20 -translate-x-1 group-hover:translate-x-0"
                        }`}
                      />
                      <span className="absolute bottom-1 right-2 text-[8px] tabular-nums text-foreground/15">
                        0{i + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* preview */}
              <div className="relative min-h-[320px] md:min-h-[380px] p-5 md:p-8 overflow-hidden">
                <DotPattern />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    <div className="flex items-start gap-4 mb-5">
                      <div className="relative w-14 h-14 md:w-16 md:h-16 shrink-0 grid place-items-center">
                        <OrbitRings className="absolute inset-0" />
                        <active.icon className="relative w-6 h-6 text-primary" />
                      </div>
                      <div className="pt-1">
                        <h3 className="text-lg md:text-2xl font-light tracking-[-0.01em]">
                          {active.title}
                        </h3>
                        <p className="mt-1 text-[11px] md:text-xs font-light text-foreground/55 leading-relaxed max-w-md">
                          {active.desc}
                        </p>
                      </div>
                    </div>

                    {/* trilha */}
                    <div className="relative pl-1">
                      <span className="absolute left-[7px] top-2 bottom-2 w-px bg-border/60" />
                      <motion.span
                        className="absolute left-[7px] top-2 w-px bg-primary origin-top"
                        initial={{ height: 0 }}
                        animate={{ height: "calc(100% - 1rem)" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                      <ul className="space-y-2.5">
                        {active.topics.map((topic, i) => (
                          <motion.li
                            key={topic}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15 + i * 0.1 }}
                            className="relative flex items-center gap-3"
                          >
                            <span className="relative z-10 grid h-[15px] w-[15px] shrink-0 place-items-center rounded-full border border-primary/40 bg-card">
                              <span className="h-1 w-1 rounded-full bg-primary" />
                            </span>
                            <span className="text-[11px] md:text-xs font-light text-foreground/70">
                              {topic}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href="#cta"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[10px] tracking-[0.18em] uppercase font-light text-primary-foreground hover:opacity-90 transition-opacity"
                      >
                        Estudar {active.title}
                        <ArrowRight className="w-3 h-3" />
                      </a>
                      <span className="inline-flex items-center gap-1.5 text-[9px] tracking-[0.18em] uppercase text-foreground/35">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/50" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary/80" />
                        </span>
                        Ativo
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Em preparação */}
        <FadeUp>
          <div className="mt-4 md:mt-5 rounded-2xl border border-border/50 bg-background/40 px-5 md:px-8 py-5 md:py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-foreground/40" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/60 font-light">
                  Em preparação
                </span>
              </div>
              <span className="text-[10px] font-light text-foreground/40">
                Sem data anunciada
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {planned.map((item, i) => (
                <motion.span
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-3.5 py-2 text-[11px] md:text-xs font-light text-foreground/60"
                >
                  <item.icon className="w-3.5 h-3.5 text-foreground/40" />
                  {item.title}
                  <span className="h-1 w-1 rounded-full bg-secondary/70 animate-pulse" />
                </motion.span>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-border/40 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <p className="text-xs font-light text-foreground/55 leading-relaxed">
                A ordem de entrada depende da procura. O modelo de adopção por
                escola começa pelas disciplinas prioritárias.
              </p>
              <a
                href="#escolas"
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase font-light text-primary whitespace-nowrap group"
              >
                Ver modelo para escolas
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </FadeUp>

        <RevealLine className="mt-12 md:mt-16" />
      </div>
    </section>
  );
};

const DotPattern = () => (
  <div
    aria-hidden
    className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(hsl(var(--primary)/0.5)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_top_right,black_5%,transparent_65%)]"
  />
);

export default DisciplinesSection;
