import { motion } from "framer-motion";
import {
  BookOpen,
  ListChecks,
  LineChart,
  Bell,
  ShieldCheck,
  Sparkles,
  MessageSquare,
  Clock,
} from "lucide-react";
import { FadeUp, RevealLine } from "./ScrollAnimations";
import EduDemoPanel from "./EduDemoPanel";
import { AutoPilotHint } from "./AutoPilot";
import { GridField, DotMatrix, EqBars } from "./MicroVisuals";

/**
 * TODO(conteúdo): validar as descrições das capacidades com o produto.
 * A lista abaixo reflete apenas o que já existe no dashboard do aluno e do tutor.
 */
const capabilities = [
  {
    icon: MessageSquare,
    title: "Explicações passo a passo",
    desc: "Quando a primeira explicação não chega, o EDU reformula com outro exemplo — quantas vezes for preciso.",
  },
  {
    icon: ListChecks,
    title: "Exercícios adaptativos",
    desc: "A dificuldade acompanha o desempenho. Cada erro volta mais tarde como revisão, não como castigo.",
  },
  {
    icon: Clock,
    title: "Plano de estudo diário",
    desc: "Sessões curtas com tempo estimado, para estudar 15 a 20 minutos sem perder o fio à meada.",
  },
  {
    icon: LineChart,
    title: "Progresso por disciplina",
    desc: "O aluno vê onde está acima ou abaixo da média e o que precisa de reforço esta semana.",
  },
  {
    icon: Bell,
    title: "Alertas para o encarregado",
    desc: "Sinais verde, amarelo e vermelho avisam a família quando o ritmo de estudo muda.",
  },
  {
    icon: BookOpen,
    title: "Relatórios para o professor",
    desc: "Dificuldades por aluno e por tópico, sem trabalho extra de correção.",
  },
];

const EduOverviewSection = () => {
  return (
    <section id="edu" className="relative py-20 md:py-32 overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 mesh-bg" />
      <GridField className="opacity-[0.12]" />
      <DotMatrix
        cols={7}
        rows={5}
        className="absolute -left-10 top-24 w-32 md:w-40 opacity-40 hidden sm:grid"
      />

      <div className="relative z-10 px-5 md:px-8 max-w-7xl mx-auto">
        <FadeUp>
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-px w-10 bg-primary origin-left"
            />
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-light">
              O EDU
            </span>
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-12 md:mb-16">
          <FadeUp delay={0.1}>
            <h2 className="text-[clamp(1.5rem,6vw,3.5rem)] leading-[1.05] font-thin tracking-[-0.02em]">
              Um educador digital que conhece o percurso de cada aluno
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div>
              <p className="text-sm md:text-base font-light text-foreground/70 leading-relaxed max-w-xl">
                O <span className="text-foreground">EDU</span> combina o material enviado
                pelo professor com o ritmo, as dificuldades e os objetivos de cada
                estudante. Explica, treina, propõe o próximo passo — e mostra a
                evolução a quem acompanha o aluno.
              </p>
              <div className="mt-4 flex items-center gap-3 text-foreground/40">
                <EqBars count={6} />
                <span className="text-[9px] tracking-[0.22em] uppercase">
                  A responder em tempo real
                </span>
              </div>
            </div>
          </FadeUp>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Capacidades */}
          <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
            {capabilities.map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group relative h-full rounded-2xl bg-card border border-border/50 p-5 md:p-6 overflow-hidden transition-colors duration-500 hover:border-primary/30"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute top-4 right-4 text-[10px] tabular-nums text-foreground/20 group-hover:text-primary/40 transition-colors">
                    0{i + 1}
                  </span>

                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-4deg]">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-sm md:text-base font-light text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-[13px] font-light text-foreground/65 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              </FadeUp>
            ))}
          </div>

          {/* Demo interactiva */}
          <FadeUp delay={0.15} className="lg:sticky lg:top-28">
            <EduDemoPanel />
            <AutoPilotHint>
              As dúvidas passam sozinhas. Clica numa para explorar ao teu ritmo.
            </AutoPilotHint>
          </FadeUp>
        </div>

        {/* Posicionamento */}
        <FadeUp delay={0.15}>
          <div className="mt-10 md:mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-primary/15 bg-primary/5 px-5 md:px-8 py-5 md:py-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <p className="text-xs md:text-sm font-light text-foreground/75 leading-relaxed">
              <span className="text-foreground">O EDU não substitui o professor.</span>{" "}
              Organiza o estudo do aluno, sinaliza quem precisa de ajuda e devolve
              ao professor tempo para o que só ele pode fazer: ensinar.
            </p>
            <Sparkles className="hidden sm:block w-4 h-4 text-primary/30 ml-auto flex-shrink-0" />
          </div>
        </FadeUp>

        <RevealLine className="mt-12 md:mt-16" />
      </div>
    </section>
  );
};

export default EduOverviewSection;
