import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CircleHelp, ShieldCheck, WifiOff, Building2, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FadeUp, RevealLine } from "./ScrollAnimations";
import { GridField, ProgressRing, DotMatrix } from "./MicroVisuals";

/**
 * Respostas propositadamente conservadoras: nada aqui inventa preços, prazos
 * ou garantias legais. O que ainda não existe é dito como "ainda não".
 * TODO(conteúdo): rever com o produto e com apoio jurídico antes do lançamento.
 */
const faqs = [
  {
    q: "O que é o EDU, na prática?",
    a: "É um educador digital que acompanha o aluno disciplina a disciplina. Usa o material enviado pelo professor para explicar, propor exercícios e indicar o próximo passo. Mostra também a evolução a quem acompanha o aluno — encarregado, professor ou escola.",
  },
  {
    q: "O EDU substitui o professor?",
    a: "Não. O EDU organiza o estudo fora da aula e sinaliza dificuldades, mas não dá notas, não substitui o currículo e não decide o percurso sozinho. O professor continua a ser quem ensina e quem valida o progresso.",
  },
  {
    q: "Que disciplinas já estão disponíveis?",
    a: "Programação, Lógica de Programação, Matemática, Matemática Discreta, Inglês e Ciências. Física, Química, Língua Portuguesa, Contabilidade e Gestão, Eletricidade e Eletrónica e Mecânica estão em preparação, sem data anunciada.",
  },
  {
    q: "Preciso de internet para usar o EDU?",
    a: "Sim. O EDU funciona no navegador e precisa de ligação à internet. O modo totalmente offline ainda não está disponível; estamos a desenhar uma versão que permita continuar a estudar com ligação intermitente.",
  },
  {
    q: "Em que dispositivos funciona?",
    a: "Num navegador atualizado, em computador, tablet ou telemóvel. Não é necessário instalar aplicações. Para uso prolongado, um ecrã maior é mais confortável, sobretudo em exercícios com código.",
  },
  {
    q: "Quanto custa?",
    a: "Os preços ainda não estão publicados. Nesta fase, o registo dá acesso antecipado à plataforma sem compromisso. Escolas interessadas podem pedir uma proposta de piloto, sem contrato longo.",
  },
  {
    q: "Os encarregados vêem as conversas do aluno?",
    a: "Não. O encarregado vê indicadores de progresso, tempo de estudo e alertas por disciplina. O conteúdo das conversas com o EDU fica no percurso do aluno. O objetivo é acompanhar, não vigiar.",
  },
  {
    q: "Como são tratados os dados de menores?",
    a: "O acesso é separado por perfil — aluno, encarregado, professor e escola — e cada escola decide quem vê o quê. Não há publicidade dirigida a alunos. Os documentos de privacidade e termos serão publicados antes da abertura ao público.",
  },
  {
    q: "Como levo o EDU para a minha escola?",
    a: "O processo começa por um diagnóstico com a direção pedagógica, seguido de formação de professores e de um piloto acompanhado com uma disciplina e algumas turmas. Só depois se decide o alargamento.",
  },
  {
    q: "Para que níveis e cursos foi pensado?",
    a: "Foi pensado para o ensino técnico em Angola e para as disciplinas onde há mais procura de apoio. O catálogo oficial por nível ainda está a ser fechado — se o seu curso tem uma disciplina específica, diga-nos.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const quickFacts = [
  { icon: ShieldCheck, label: "Acessos separados por perfil" },
  { icon: WifiOff, label: "Requer ligação à internet" },
  { icon: Building2, label: "Pilotos com escolas" },
];

const FaqSection = () => {
  const [openValue, setOpenValue] = useState<string>("");

  return (
    <section id="faq" className="relative py-20 md:py-32 overflow-hidden scroll-mt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="absolute inset-0 geometric-bg opacity-50" />
      <GridField className="opacity-[0.1]" />

      <div className="relative z-10 px-5 md:px-8 max-w-6xl mx-auto">
        <FadeUp>
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-px w-10 bg-primary origin-left"
            />
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-light">
              Perguntas frequentes
            </span>
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <FadeUp delay={0.1}>
              <h2 className="text-[clamp(1.5rem,6vw,3.5rem)] leading-[1.05] font-thin tracking-[-0.02em] mb-4">
                Respostas diretas, sem letra pequena
              </h2>
            </FadeUp>
            <FadeUp delay={0.15}>
              <p className="text-sm md:text-base font-light text-foreground/70 leading-relaxed mb-6">
                O que ainda não existe é dito como “ainda não”. Se faltar alguma
                pergunta, ela deve entrar aqui.
              </p>
            </FadeUp>

            <FadeUp delay={0.18}>
              <div className="flex items-center gap-4 mb-6 rounded-2xl border border-border/50 bg-card/50 px-4 py-3">
                <div className="relative w-12 h-12 shrink-0 grid place-items-center">
                  <ProgressRing value={100} size={48} stroke={2} />
                  <span className="absolute text-[11px] tabular-nums text-primary">
                    {faqs.length}
                  </span>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-foreground/45">
                    Respostas publicadas
                  </p>
                  <p className="text-[10px] font-light text-foreground/35">
                    Atualizado quando o produto muda.
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <ul className="space-y-2.5">
                {quickFacts.map((fact) => (
                  <li key={fact.label} className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/15 flex items-center justify-center flex-shrink-0">
                      <fact.icon className="w-4 h-4 text-primary" />
                    </span>
                    <span className="text-[11px] md:text-xs font-light text-foreground/65">
                      {fact.label}
                    </span>
                  </li>
                ))}
              </ul>
            </FadeUp>

            <DotMatrix cols={8} rows={3} className="mt-8 w-40 opacity-40 hidden lg:grid" />
          </div>

          <FadeUp delay={0.15}>
            <div className="relative rounded-2xl bg-card border border-border/50 overflow-hidden">
              {/* linha de varrimento */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/[0.07] to-transparent"
                animate={{ y: ["-10%", "1200%"] }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              />

              <div className="flex items-center justify-between px-5 md:px-7 py-3 border-b border-border/40">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-[9px] tracking-[0.26em] uppercase text-foreground/45">
                    Base de respostas · EDU
                  </span>
                </div>
                <Sparkles className="w-3.5 h-3.5 text-primary/40" />
              </div>

              <Accordion
                type="single"
                collapsible
                value={openValue}
                onValueChange={setOpenValue}
                className="w-full px-2 md:px-3"
              >
                {faqs.map((item, i) => {
                  const value = `item-${i}`;
                  const isOpen = openValue === value;
                  return (
                    <AccordionItem
                      key={item.q}
                      value={value}
                      className="relative border-border/40 last:border-b-0"
                    >
                      <AnimatePresence>
                        {isOpen && (
                          <motion.span
                            layoutId="faq-active-rail"
                            className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-primary"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                        )}
                      </AnimatePresence>

                      <AccordionTrigger className="group text-left text-xs md:text-sm font-light text-foreground/80 hover:no-underline hover:text-primary transition-colors py-4 md:py-5 px-3 md:px-4 [&>svg]:text-primary/40 [&>svg]:group-hover:text-primary">
                        <span className="flex items-start gap-3 pr-4">
                          <span className="mt-0.5 text-[9px] tabular-nums text-foreground/20 group-hover:text-primary/50 transition-colors">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {item.q}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="pl-10 md:pl-11 pr-3 md:pr-5 text-xs md:text-[13px] font-light text-foreground/65 leading-relaxed">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>

              <div className="flex items-center gap-2 px-5 md:px-7 py-3 border-t border-border/40">
                <CircleHelp className="w-3 h-3 text-foreground/30" />
                <p className="text-[9px] font-light text-foreground/30">
                  Sem letra pequena: se uma resposta mudar, esta lista muda com ela.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>

        <RevealLine className="mt-12 md:mt-16" />
      </div>
    </section>
  );
};

export default FaqSection;
