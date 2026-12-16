import { motion } from "framer-motion";
import {
  GraduationCap,
  Users,
  PenLine,
  School,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Bell,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FadeUp, RevealLine } from "./ScrollAnimations";
import { ProgressRing, SparkLine, EqBars } from "./MicroVisuals";
import { AutoPilotBar, AutoPilotControl, AutoPilotHint, useAutoPilot } from "./AutoPilot";

const audiences = [
  {
    id: "aluno",
    label: "Aluno",
    icon: GraduationCap,
    title: "Estudar deixa de ser adivinhar por onde começar",
    desc: "O EDU conhece o material da tua turma e adapta-o ao teu ritmo. Perguntas à vontade, sem medo de parecer lento.",
    bullets: [
      "Perguntas em linguagem simples e recebes a explicação reformulada quantas vezes precisares.",
      "Exercícios com dificuldade ajustada ao teu desempenho, corrigidos na hora.",
      "Um plano curto para hoje, com tempo estimado — 15 a 20 minutos por sessão.",
      "Vês o teu progresso por disciplina e sabes o que revisar antes do teste.",
    ],
    cta: { label: "Criar conta", href: "#cta" },
  },
  {
    id: "encarregado",
    label: "Encarregado",
    icon: Users,
    title: "Saber como está o seu filho sem o interrogar",
    desc: "Acompanhamento claro, com sinais simples em vez de gráficos complicados. Sem precisar de ser professor para entender.",
    bullets: [
      "Indicador verde, amarelo ou vermelho por disciplina, atualizado com o estudo real.",
      "Alerta quando o ritmo de estudo cai ou um tópico fica repetidamente por resolver.",
      "Resumo semanal do tempo de estudo e das metas cumpridas.",
      "Sem acesso ao conteúdo das conversas do aluno — só ao progresso.",
    ],
    cta: { label: "Ver como funciona", href: "#impacto" },
  },
  {
    id: "professor",
    label: "Professor",
    icon: PenLine,
    title: "Chegar a cada aluno sem duplicar trabalho",
    desc: "Envia os teus materiais e o EDU distribui-os de forma personalizada. Tu recebes o mapa das dificuldades da turma.",
    bullets: [
      "Carregas o material da disciplina e o EDU usa-o como base das explicações.",
      "Vês dificuldades por aluno e por tópico, sem corrigir exercício a exercício.",
      "Identificas quem precisa de atenção antes do teste, não depois.",
      "O EDU não substitui a tua aula: prepara o aluno para ela.",
    ],
    cta: { label: "Entrar como tutor", href: "#cta" },
  },
  {
    id: "escola",
    label: "Escola",
    icon: School,
    title: "Uma camada de apoio pedagógico sobre a estrutura existente",
    desc: "Formação de professores, acompanhamento com turmas reais e relatórios para a direção. Sem substituir currículo nem sistema de gestão.",
    bullets: [
      "Painéis por escola, curso e turma, com evolução ao longo do período.",
      "Formação prática de professores e coordenadores na fase inicial.",
      "Integração progressiva: uma turma primeiro, depois alargamento.",
      "Requisitos técnicos mínimos: navegador atualizado e ligação à internet.",
    ],
    cta: { label: "Ver modelo para escolas", href: "#escolas" },
  },
];

const PersonaVisual = ({ id }: { id: string }) => {
  if (id === "aluno") {
    return (
      <div className="flex items-center gap-4">
        <ProgressRing value={68} size={84} stroke={3}>
          <div className="text-center">
            <p className="text-sm font-light tabular-nums">68%</p>
            <p className="text-[8px] tracking-[0.15em] uppercase text-foreground/40">
              Matemática
            </p>
          </div>
        </ProgressRing>
        <div className="flex-1 min-w-0">
          <p className="text-[9px] tracking-[0.2em] uppercase text-foreground/40 mb-2">
            Sequência de estudo
          </p>
          <div className="flex items-center gap-1.5">
            {[1, 1, 1, 1, 0, 0, 0].map((done, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                className={`h-6 w-6 rounded-md border text-[8px] grid place-items-center ${
                  done
                    ? "border-primary/40 bg-primary/15 text-primary"
                    : "border-border/60 text-foreground/25"
                }`}
              >
                {done ? "✓" : i + 1}
              </motion.span>
            ))}
          </div>
          <p className="mt-2 text-[9px] font-light text-foreground/35">
            +2 dias de sequência esta semana
          </p>
        </div>
      </div>
    );
  }

  if (id === "encarregado") {
    const rows = [
      { subject: "Matemática", state: "verde", dot: "bg-primary" },
      { subject: "Programação", state: "verde", dot: "bg-primary" },
      { subject: "Inglês", state: "amarelo", dot: "bg-secondary" },
    ];
    return (
      <div className="space-y-2">
        {rows.map((row, i) => (
          <motion.div
            key={row.subject}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            className="flex items-center justify-between rounded-lg border border-border/50 bg-background/40 px-3 py-2"
          >
            <span className="text-[11px] font-light text-foreground/70">
              {row.subject}
            </span>
            <span className="flex items-center gap-1.5 text-[9px] tracking-[0.15em] uppercase text-foreground/45">
              {row.state}
              <span className="relative flex h-1.5 w-1.5">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full ${row.dot}/60`}
                />
                <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${row.dot}`} />
              </span>
            </span>
          </motion.div>
        ))}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="flex items-center gap-1.5 pt-1 text-[9px] font-light text-foreground/40"
        >
          <Bell className="w-3 h-3 text-secondary" />
          Alerta enviado quando o ritmo cai
        </motion.p>
      </div>
    );
  }

  if (id === "professor") {
    const topics = [
      { name: "Equações", value: 42 },
      { name: "Funções", value: 68 },
      { name: "Geometria", value: 81 },
      { name: "Estatística", value: 55 },
    ];
    return (
      <div className="space-y-2.5">
        <p className="text-[9px] tracking-[0.2em] uppercase text-foreground/40">
          Dificuldade por tópico · turma
        </p>
        {topics.map((topic, i) => (
          <div key={topic.name} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-[10px] font-light text-foreground/55">
              {topic.name}
            </span>
            <div className="h-1.5 flex-1 rounded-full bg-border/50 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-primary/70"
                initial={{ width: 0 }}
                animate={{ width: `${topic.value}%` }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: "easeOut" }}
              />
            </div>
            <span className="w-8 text-right text-[9px] tabular-nums text-foreground/35">
              {topic.value}%
            </span>
          </div>
        ))}
        <p className="pt-1 text-[9px] font-light text-foreground/35">
          Exemplo de painel: erros por tópico, não por aluno.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[9px] tracking-[0.2em] uppercase text-foreground/40">
          Turmas · período atual
        </p>
        <EqBars count={5} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[0.82, 0.64, 0.71, 0.58, 0.77, 0.46].map((value, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }}
            className="rounded-lg border border-border/50 bg-background/40 p-2"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[8px] tracking-[0.1em] uppercase text-foreground/35">
                1{i + 1}ª
              </span>
              <span className="h-1 w-1 rounded-full bg-primary/70" />
            </div>
            <div className="h-1 rounded-full bg-border/50 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-primary/60"
                initial={{ width: 0 }}
                animate={{ width: `${value * 100}%` }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.06 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
      <SparkLine points={[35, 42, 38, 55, 61, 58, 72, 78]} height={34} />
    </div>
  );
};

const AUDIENCE_INTERVAL = 9000;

const AudienceSection = () => {
  const { ref, index, select, resume, mode, running } = useAutoPilot({
    length: audiences.length,
    interval: AUDIENCE_INTERVAL,
  });
  const value = audiences[index]?.id ?? audiences[0].id;

  return (
    <section id="para-quem" className="relative py-20 md:py-32 overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 mesh-bg opacity-50" />

      <div className="relative z-10 px-5 md:px-8 max-w-7xl mx-auto">
        <FadeUp>
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-px w-10 bg-primary origin-left"
            />
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-light">
              Para quem
            </span>
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-10 md:mb-14">
          <FadeUp delay={0.1}>
            <h2 className="text-[clamp(1.5rem,6vw,3.5rem)] leading-[1.05] font-thin tracking-[-0.02em]">
              Um sistema, quatro formas de o usar
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-sm md:text-base font-light text-foreground/70 leading-relaxed max-w-xl">
              Aluno, encarregado, professor e escola vêem coisas diferentes do
              mesmo percurso. Muda de perfil para ver o que muda no ecrã.
            </p>
            <AutoPilotHint>
              Os perfis passam sozinhos. Clica num perfil para explorar ao teu ritmo.
            </AutoPilotHint>
          </FadeUp>
        </div>

        <FadeUp delay={0.15}>
          <div ref={ref}>
            <Tabs
              value={value}
              onValueChange={(next) => {
                const nextIndex = audiences.findIndex((a) => a.id === next);
                if (nextIndex >= 0) select(nextIndex);
              }}
              className="w-full"
            >
              <TabsList className="w-full h-auto flex flex-wrap justify-start gap-1.5 bg-transparent p-0 mb-3">
                {audiences.map((a) => (
                  <TabsTrigger
                    key={a.id}
                    value={a.id}
                    className="group relative inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3.5 md:px-5 py-2.5 text-[10px] md:text-[11px] tracking-[0.15em] uppercase font-light text-foreground/60 transition-colors data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <a.icon className="w-3.5 h-3.5" />
                      {a.label}
                    </span>
                    {value === a.id && (
                      <motion.span
                        layoutId="audience-pill"
                        className="absolute inset-0 rounded-full border border-primary/40 bg-primary/10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="mb-6 md:mb-8 flex items-center gap-3">
                <AutoPilotBar
                  running={running}
                  cycleKey={value}
                  interval={AUDIENCE_INTERVAL}
                  className="flex-1"
                />
                <AutoPilotControl mode={mode} running={running} onResume={resume} />
              </div>

              {audiences.map((a) => (
                <TabsContent key={a.id} value={a.id} className="mt-0 focus-visible:outline-none">
                  <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-0 rounded-2xl border border-border/50 bg-card overflow-hidden">
                    <div className="p-5 md:p-8 lg:p-10">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center mb-5">
                        <a.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-lg md:text-2xl font-light tracking-[-0.01em] mb-3">
                        {a.title}
                      </h3>
                      <p className="text-xs md:text-sm font-light text-foreground/65 leading-relaxed mb-6">
                        {a.desc}
                      </p>

                      <ul className="space-y-3 mb-7">
                        {a.bullets.map((bullet, i) => (
                          <motion.li
                            key={bullet}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.08 + i * 0.07 }}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2 className="w-4 h-4 text-primary/70 mt-0.5 flex-shrink-0" />
                            <span className="text-xs md:text-[13px] font-light text-foreground/70 leading-relaxed">
                              {bullet}
                            </span>
                          </motion.li>
                        ))}
                      </ul>

                      <a
                        href={a.cta.href}
                        className="inline-flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase font-light text-primary group"
                      >
                        {a.cta.label}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </a>
                    </div>

                    {/* vista ilustrativa */}
                    <div className="relative border-t lg:border-t-0 lg:border-l border-border/40 bg-background/40 p-5 md:p-8 min-h-[240px] flex flex-col justify-center">
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-[0.3] [background-image:linear-gradient(hsl(var(--primary)/0.25)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.25)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_5%,transparent_70%)]"
                      />
                      <div className="relative">
                        <span className="inline-flex items-center gap-1.5 mb-4 text-[9px] tracking-[0.22em] uppercase text-foreground/35">
                          <Sparkles className="w-3 h-3 text-primary/60" />
                          Vista ilustrativa
                        </span>
                        <PersonaVisual id={a.id} />
                      </div>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </FadeUp>

        <RevealLine className="mt-12 md:mt-16" />
      </div>
    </section>
  );
};

export default AudienceSection;
