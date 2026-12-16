import { AnimatePresence, motion } from "framer-motion";
import {
  School,
  Building2,
  Handshake,
  GraduationCap,
  LineChart,
  ShieldCheck,
  Users,
  ArrowRight,
  Mail,
  Check,
  Sparkles,
} from "lucide-react";
import { FadeUp, RevealLine } from "./ScrollAnimations";
import { SITE, hasContactChannel } from "@/lib/site";
import { SparkLine, EqBars, ProgressRing } from "./MicroVisuals";
import { AutoPilotBar, AutoPilotControl, AutoPilotHint, useAutoPilot } from "./AutoPilot";

const phases = [
  {
    num: "01",
    title: "Diagnóstico",
    duration: "1 a 2 semanas",
    desc: "Conhecemos a escola, os cursos e as turmas. Definimos a disciplina, as turmas e os indicadores do primeiro período de utilização.",
    items: ["Reunião com a direção pedagógica", "Escolha da disciplina e das turmas", "Definição dos indicadores a acompanhar"],
  },
  {
    num: "02",
    title: "Formação",
    duration: "1 sessão prática",
    desc: "Professores e coordenadores aprendem a carregar materiais, ler os painéis e interpretar os alertas.",
    items: ["Sessão de formação com professores", "Acesso de demonstração para a direção", "Guia escrito para uso autónomo"],
  },
  {
    num: "03",
    title: "Acompanhamento",
    duration: "1 período",
    desc: "O EDU entra em uso real com acompanhamento próximo. No fim, revemos resultados com a direção e decidimos o alargamento.",
    items: ["Acompanhamento semanal", "Relatório de progresso por turma", "Reunião de balanço e próximos passos"],
  },
];

const benefits = [
  {
    icon: LineChart,
    title: "Relatórios para a direção",
    desc: "Evolução por escola, curso e turma, com o tempo de estudo e os tópicos mais frágeis.",
  },
  {
    icon: Users,
    title: "Apoio ao professor",
    desc: "Menos tempo a corrigir e a repetir o mesmo esclarecimento, mais tempo para acompanhar quem precisa.",
  },
  {
    icon: GraduationCap,
    title: "Acompanhamento do aluno",
    desc: "Estudo orientado fora da aula, no ritmo de cada estudante e no material da própria escola.",
  },
  {
    icon: ShieldCheck,
    title: "Dados sob controlo",
    desc: "Acessos separados por perfil. A escola decide quem vê o quê. Sem publicidade aos alunos.",
  },
];

const PhasePreview = ({ index }: { index: number }) => {
  if (index === 0) {
    return (
      <div className="space-y-2.5">
        <p className="text-[9px] tracking-[0.22em] uppercase text-foreground/40">
          Definição do âmbito
        </p>
        {[
          { label: "Curso", value: "por definir" },
          { label: "Disciplina", value: "por definir" },
          { label: "Turmas", value: "por definir" },
        ].map((row, i) => (
          <motion.div
            key={row.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            className="flex items-center justify-between rounded-lg border border-border/50 bg-background/40 px-3 py-2"
          >
            <span className="text-[10px] font-light text-foreground/55">{row.label}</span>
            <span className="flex items-center gap-2">
              <motion.span
                animate={{ opacity: [0.25, 0.7, 0.25] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                className="h-1 w-10 rounded-full bg-primary/40"
              />
              <span className="text-[9px] tracking-[0.12em] uppercase text-foreground/35">
                {row.value}
              </span>
            </span>
          </motion.div>
        ))}
        <p className="pt-1 text-[9px] font-light text-foreground/35">
          Nada é decidido sem a escola.
        </p>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="space-y-2.5">
        <p className="text-[9px] tracking-[0.22em] uppercase text-foreground/40">
          Sessão de formação
        </p>
        {["Carregar materiais", "Ler o painel da turma", "Interpretar alertas"].map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.25 }}
            className="flex items-center gap-2.5 rounded-lg border border-border/50 bg-background/40 px-3 py-2"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.35 + i * 0.25, type: "spring", stiffness: 400, damping: 20 }}
              className="grid h-4 w-4 place-items-center rounded-full bg-primary text-primary-foreground"
            >
              <Check className="w-2.5 h-2.5" strokeWidth={3} />
            </motion.span>
            <span className="text-[10px] font-light text-foreground/60">{item}</span>
          </motion.div>
        ))}
        <div className="flex items-center gap-2 pt-1">
          <div className="flex -space-x-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="grid h-5 w-5 place-items-center rounded-full border border-card bg-primary/15 text-[7px] text-primary"
              >
                {["P", "C", "D"][i]}
              </span>
            ))}
          </div>
          <span className="text-[9px] font-light text-foreground/35">
            professores e coordenação
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[9px] tracking-[0.22em] uppercase text-foreground/40">
          Acompanhamento por turma
        </p>
        <EqBars count={5} />
      </div>
      {[
        { name: "Turma A", value: 74 },
        { name: "Turma B", value: 61 },
        { name: "Turma C", value: 68 },
      ].map((turma, i) => (
        <div key={turma.name} className="flex items-center gap-3">
          <span className="w-14 shrink-0 text-[10px] font-light text-foreground/55">
            {turma.name}
          </span>
          <div className="h-1.5 flex-1 rounded-full bg-border/50 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-primary/70"
              initial={{ width: 0 }}
              animate={{ width: `${turma.value}%` }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: "easeOut" }}
            />
          </div>
          <span className="w-7 text-right text-[9px] tabular-nums text-foreground/35">
            {turma.value}%
          </span>
        </div>
      ))}
      <SparkLine points={[22, 30, 28, 41, 47, 52, 58, 66]} height={36} />
      <p className="text-[9px] font-light text-foreground/30">
        Vista ilustrativa. Os indicadores reais são definidos com a escola.
      </p>
    </div>
  );
};

const SCHOOLS_INTERVAL = 7000;

const SchoolsSection = () => {
  const canContact = hasContactChannel();
  const { ref, index, select, resume, mode, running } = useAutoPilot({
    length: phases.length,
    interval: SCHOOLS_INTERVAL,
  });

  return (
    <section id="escolas" className="relative py-20 md:py-32 overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 geometric-bg opacity-70" />

      <div className="relative z-10 px-5 md:px-8 max-w-7xl mx-auto">
        <FadeUp>
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-px w-10 bg-primary origin-left"
            />
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-light">
              Escolas e parceiros
            </span>
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-10 md:mb-14">
          <FadeUp delay={0.1}>
            <h2 className="text-[clamp(1.5rem,6vw,3.5rem)] leading-[1.05] font-thin tracking-[-0.02em]">
              Uma introdução faseada, com a escola a decidir cada passo
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-sm md:text-base font-light text-foreground/70 leading-relaxed max-w-xl">
              A entrada é faseada: começa-se por uma disciplina e por um conjunto
              definido de turmas, mede-se o que muda e só depois se alarga. Sem
              contratos longos nem promessas que ainda não podemos provar.
            </p>
            <AutoPilotHint>
              As três fases avançam sozinhas. Clica numa fase para explorar ao teu ritmo.
            </AutoPilotHint>
          </FadeUp>
        </div>

        {/* Stepper interactivo */}
        <div ref={ref}>
          <FadeUp delay={0.1}>
            <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl overflow-hidden">
              {/* tabs das fases */}
              <div className="grid grid-cols-3">
                {phases.map((phase, i) => {
                  const isActive = i === index;
                  return (
                    <button
                      key={phase.num}
                      type="button"
                      onClick={() => select(i)}
                      aria-pressed={isActive}
                      className={`relative px-3 md:px-6 py-4 text-left transition-colors duration-300 ${
                        isActive ? "bg-primary/10" : "bg-card/40 hover:bg-primary/5"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={`text-[10px] tabular-nums transition-colors ${
                            isActive ? "text-primary" : "text-foreground/25"
                          }`}
                        >
                          {phase.num}
                        </span>
                        <span
                          className={`hidden sm:block text-[9px] tracking-[0.24em] uppercase transition-colors ${
                            isActive ? "text-primary/80" : "text-foreground/30"
                          }`}
                        >
                          Fase
                        </span>
                      </div>
                      <span
                        className={`block text-[11px] md:text-sm font-light leading-tight transition-colors ${
                          isActive ? "text-foreground" : "text-foreground/50"
                        }`}
                      >
                        {phase.title}
                      </span>

                      {isActive && (
                        <motion.span
                          layoutId="school-phase-bar"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* linha de progresso / tempo até à próxima fase */}
              {running ? (
                <AutoPilotBar
                  running={running}
                  cycleKey={index}
                  interval={SCHOOLS_INTERVAL}
                  className="bg-border/40"
                />
              ) : (
                <div className="h-px bg-border/40 relative">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-primary/70"
                    animate={{ width: `${((index + 1) / phases.length) * 100}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              )}

              <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                <div className="p-5 md:p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28 }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] tracking-[0.25em] uppercase text-primary/80">
                          Fase {phases[index].num}
                        </span>
                        <span className="text-[9px] tracking-[0.15em] uppercase text-foreground/35">
                          {phases[index].duration}
                        </span>
                      </div>

                      <h3 className="text-lg md:text-2xl font-light mb-2">
                        {phases[index].title}
                      </h3>
                      <p className="text-xs md:text-[13px] font-light text-foreground/60 leading-relaxed mb-5 max-w-lg">
                        {phases[index].desc}
                      </p>

                      <ul className="space-y-2.5">
                        {phases[index].items.map((item, i) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.08 }}
                            className="flex items-start gap-2.5"
                          >
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                            <span className="text-[11px] md:text-xs font-light text-foreground/65 leading-relaxed">
                              {item}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {phases.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => select(i)}
                        aria-label={`Ver a fase ${i + 1}`}
                        aria-pressed={i === index}
                        className="group flex h-6 items-center px-0.5"
                      >
                        <span
                          className={`h-1 rounded-full transition-all duration-500 ${
                            i === index ? "w-8 bg-primary" : "w-3 bg-border group-hover:bg-primary/40"
                          }`}
                        />
                      </button>
                    ))}
                    <AutoPilotControl
                      mode={mode}
                      running={running}
                      onResume={resume}
                      className="ml-1"
                    />
                  </div>
                </div>

                {/* preview */}
                <div className="relative border-t lg:border-t-0 lg:border-l border-border/40 bg-background/40 p-5 md:p-8">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.25] [background-image:radial-gradient(hsl(var(--primary)/0.5)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_5%,transparent_70%)]"
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center gap-1.5 text-[9px] tracking-[0.22em] uppercase text-foreground/35">
                        <Sparkles className="w-3 h-3 text-primary/60" />
                        Painel da escola
                      </span>
                      <ProgressRing value={((index + 1) / phases.length) * 100} size={32} stroke={2}>
                        <span className="text-[7px] tabular-nums text-foreground/50">
                          {index + 1}/3
                        </span>
                      </ProgressRing>
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.99 }}
                        transition={{ duration: 0.3 }}
                      >
                        <PhasePreview index={index} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* O que a escola recebe */}
        <FadeUp>
          <div className="mt-10 md:mt-14 mb-4 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/60 font-light">
              O que a escola recebe
            </span>
          </div>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-10 md:mb-14">
          {benefits.map((b, i) => (
            <FadeUp key={b.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -3 }}
                className="group h-full rounded-2xl border border-border/50 bg-background/40 p-5 transition-colors hover:border-primary/25"
              >
                <b.icon className="w-5 h-5 text-primary mb-3 transition-transform duration-500 group-hover:scale-110" />
                <h3 className="text-sm font-light mb-1.5">{b.title}</h3>
                <p className="text-[11px] md:text-xs font-light text-foreground/60 leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            </FadeUp>
          ))}
        </div>

        {/* CTA */}
        <FadeUp>
          <div className="rounded-2xl border border-primary/15 bg-primary/5 px-5 md:px-8 py-6 md:py-8">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Handshake className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-light mb-1.5">
                    Quer avaliar o EDU na sua escola?
                  </h3>
                  <p className="text-xs md:text-sm font-light text-foreground/65 leading-relaxed max-w-xl">
                    Diga-nos a escola, o curso e a disciplina. Preparamos uma proposta
                    de introdução faseada, ajustada à realidade da escola.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 lg:flex-shrink-0">
                {canContact ? (
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-[11px] tracking-[0.2em] uppercase font-light hover:opacity-90 transition-opacity"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Falar com a equipa
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title="Contacto institucional ainda não publicado"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 text-foreground/40 px-6 py-3 text-[11px] tracking-[0.2em] uppercase font-light cursor-not-allowed"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Contacto em breve
                  </span>
                )}

                <a
                  href="#recursos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-[11px] tracking-[0.2em] uppercase font-light text-foreground/70 hover:bg-foreground/5 transition-colors group"
                >
                  Ver guias
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            <p className="mt-5 pt-4 border-t border-primary/10 text-[10px] font-light text-foreground/40 flex items-center gap-2">
              <School className="w-3 h-3" />
              {/* TODO(conteúdo): substituir por e-mail/telefone oficiais quando existirem. */}
              Contacto institucional por publicar.
            </p>
          </div>
        </FadeUp>

        <RevealLine className="mt-12 md:mt-16" />
      </div>
    </section>
  );
};

export default SchoolsSection;
