import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

const privacySections: LegalSection[] = [
  {
    id: "responsavel",
    title: "1. Quem é responsável",
    paragraphs: [
      `${SITE.name} disponibiliza o ${SITE.productName}, uma plataforma de aprendizagem orientada para Angola. A entidade jurídica responsável pelo tratamento dos dados e os respectivos contactos institucionais ainda não estão identificados nesta versão do site. Esta informação deve ser completada antes da abertura pública do serviço.`,
    ],
  },
  {
    id: "dados",
    title: "2. Que dados são tratados",
    paragraphs: [
      "No fluxo de criação de conta actualmente disponível, são pedidos o nome, endereço de e-mail, perfil (aluno, tutor ou professor), data de nascimento, país e palavra-passe. A aplicação também guarda a sessão iniciada e a preferência de tema claro ou escuro.",
      "A plataforma destina-se a contextos educativos e poderá envolver menores. Não introduzas dados sensíveis nem informações de terceiros nos campos da aplicação.",
    ],
  },
  {
    id: "utilizacao",
    title: "3. Como os dados são utilizados",
    paragraphs: [
      "Na versão actual, os dados do registo e a palavra-passe são guardados no armazenamento local do navegador utilizado. A sessão pode ser mantida no armazenamento da sessão ou no armazenamento local, consoante a opção de início de sessão. A preferência de tema também fica guardada no navegador.",
      "O fluxo de autenticação desta versão é uma demonstração local: não implementa envio do registo para um serviço de contas nem recuperação efectiva da palavra-passe por e-mail. As funcionalidades futuras, incluindo as de aprendizagem e acompanhamento, poderão tratar dados adicionais; serão explicadas antes de serem disponibilizadas.",
    ],
  },
  {
    id: "seguranca",
    title: "4. Armazenamento e segurança",
    paragraphs: [
      "O armazenamento local do navegador não equivale a um serviço seguro de gestão de contas. Nesta versão, a palavra-passe é guardada no próprio dispositivo e não deve ser reutilizada noutros serviços. Evita criar uma conta com uma palavra-passe real ou introduzir informação cuja divulgação possa causar danos.",
      "Os dados guardados no navegador permanecem nesse dispositivo até serem removidos pelo utilizador ou pelo próprio navegador. Terminar sessão remove a sessão activa, mas não apaga os dados de registo guardados localmente.",
    ],
  },
  {
    id: "partilha",
    title: "5. Partilha e tecnologias de armazenamento",
    paragraphs: [
      "O fluxo de registo descrito nesta política não envia os dados da conta a terceiros. A aplicação utiliza o armazenamento local do navegador para as finalidades indicadas acima. Esta descrição limita-se às funcionalidades actualmente implementadas e não abrange serviços de alojamento ou funcionalidades que venham a ser integrados.",
      "Não uses a plataforma para partilhar dados pessoais de outros alunos, encarregados, professores ou colegas sem autorização.",
    ],
  },
  {
    id: "direitos",
    title: "6. Controlo dos teus dados",
    paragraphs: [
      "Podes terminar a sessão e apagar os dados guardados pelo site através das definições de armazenamento ou de dados de navegação do teu navegador. A versão actual não dispõe de uma ferramenta de gestão ou eliminação de contas dentro da aplicação.",
      "Para pedidos sobre acesso, correcção ou eliminação de dados, contacta o responsável pela plataforma. Os canais oficiais de contacto ainda não estão publicados; serão acrescentados quando forem confirmados.",
    ],
  },
  {
    id: "menores",
    title: "7. Utilizadores menores",
    paragraphs: [
      "Se fores menor de idade, utiliza a plataforma com conhecimento e autorização do teu encarregado de educação. Encarregados e instituições devem assegurar que qualquer informação de alunos é partilhada com autorização adequada e apenas para fins educativos.",
    ],
  },
  {
    id: "alteracoes",
    title: "8. Alterações a esta política",
    paragraphs: [
      "Esta política poderá ser actualizada quando as funcionalidades ou práticas de tratamento mudarem. A data no início da página identifica a última revisão. Alterações relevantes devem ser comunicadas antes de produzirem efeitos.",
    ],
  },
];

const termsSections: LegalSection[] = [
  {
    id: "servico",
    title: "1. Sobre o serviço",
    paragraphs: [
      `${SITE.name} apresenta o ${SITE.productName}, uma plataforma de apoio à aprendizagem. As funcionalidades, conteúdos e condições comerciais podem evoluir. A informação publicada no site não constitui uma garantia de que uma funcionalidade específica esteja disponível.`,
      "A versão actual inclui um fluxo de demonstração de registo e início de sessão que funciona localmente no navegador. Não uses esta demonstração como serviço de gestão de contas ou como repositório de informação escolar confidencial.",
    ],
  },
  {
    id: "conta",
    title: "2. Conta e elegibilidade",
    paragraphs: [
      "Quando criares uma conta, fornece informação correcta e mantém o controlo do dispositivo e dos dados de acesso. És responsável pelas actividades realizadas através da tua sessão.",
      "Se fores menor de idade, só deves utilizar o serviço com conhecimento e autorização do teu encarregado de educação. Professores, encarregados e instituições devem ter autorização para introduzir ou gerir dados de alunos.",
    ],
  },
  {
    id: "utilizacao-aceitavel",
    title: "3. Utilização aceitável",
    paragraphs: ["Ao utilizar o site, comprometes-te a:"],
    bullets: [
      "respeitar a lei, os direitos de terceiros e as regras da tua escola ou instituição;",
      "não tentar aceder a contas, dados ou sistemas sem autorização;",
      "não introduzir conteúdo ilegal, abusivo, enganador ou que exponha dados pessoais de terceiros;",
      "não interferir com o funcionamento, a segurança ou a disponibilidade do site.",
    ],
  },
  {
    id: "conteudos",
    title: "4. Conteúdos educativos e inteligência artificial",
    paragraphs: [
      "Quando disponibilizados, os conteúdos educativos e as respostas automatizadas destinam-se a apoiar o estudo. Podem conter erros, estar incompletos ou não corresponder ao currículo aplicável. Verifica informação importante com um professor ou outra fonte qualificada.",
      "Estas ferramentas não substituem o ensino, a orientação de um professor, a avaliação escolar nem o aconselhamento profissional. Não tomes decisões importantes exclusivamente com base numa resposta automatizada.",
    ],
  },
  {
    id: "propriedade",
    title: "5. Propriedade intelectual",
    paragraphs: [
      "O nome Mentor Digital, a marca EDU, o design e os conteúdos próprios do site pertencem aos respectivos titulares ou são utilizados com autorização. Estes termos não transferem direitos de propriedade intelectual. Só podes utilizar os conteúdos nos limites permitidos pela lei e por eventuais autorizações aplicáveis.",
      "Ao partilhares materiais, declara que tens o direito de o fazer e que a sua utilização para fins educativos não viola direitos de terceiros.",
    ],
  },
  {
    id: "disponibilidade",
    title: "6. Disponibilidade e alterações",
    paragraphs: [
      "O serviço pode ser alterado, suspenso ou descontinuado para manutenção, segurança ou evolução do produto. Procuraremos informar sobre alterações relevantes quando possível, sem garantir disponibilidade contínua ou sem interrupções.",
      "Os preços e condições para escolas ainda não estão publicados. Qualquer oferta futura será apresentada separadamente, antes da contratação.",
    ],
  },
  {
    id: "privacidade",
    title: "7. Privacidade",
    paragraphs: [
      "O tratamento de dados e as limitações da versão actual estão descritos na nossa Política de Privacidade. Lê-a antes de utilizar o serviço e não introduzas dados pessoais sensíveis nesta versão de demonstração.",
    ],
  },
  {
    id: "responsabilidade",
    title: "8. Responsabilidade",
    paragraphs: [
      "Na medida permitida pela lei aplicável, o serviço é disponibilizado no estado em que se encontra, sem garantia de adequação a uma finalidade específica. Nada nestes termos exclui direitos ou responsabilidades que não possam ser afastados por lei.",
    ],
  },
  {
    id: "contacto-alteracoes",
    title: "9. Contacto e actualizações dos termos",
    paragraphs: [
      "Os canais oficiais para questões sobre estes termos ainda não estão publicados. Esta página será actualizada quando os dados institucionais forem confirmados. A data no início identifica a última revisão.",
    ],
  },
];

const documentContent = {
  privacy: {
    eyebrow: "Transparência e dados",
    title: "Política de Privacidade",
    intro:
      "Explicamos que informação a versão actual da plataforma guarda no teu navegador e como a podes controlar.",
    sections: privacySections,
  },
  terms: {
    eyebrow: "Utilização da plataforma",
    title: "Termos de Utilização",
    intro:
      "Estes termos descrevem as regras básicas para utilizar o Mentor Digital e o que esperar da versão actualmente disponível.",
    sections: termsSections,
  },
};

interface LegalPageProps {
  kind: keyof typeof documentContent;
}

const LegalPage = ({ kind }: LegalPageProps) => {
  const document = documentContent[kind];
  const isPrivacy = kind === "privacy";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [kind]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
          <Link
            to="/"
            className="text-sm font-light uppercase tracking-[0.2em] text-foreground"
          >
            Mentor <span className="text-primary-readable">Digital</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-foreground/65 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar ao início
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-20">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs tracking-wide text-primary-readable">
            {isPrivacy ? (
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            )}
            {document.eyebrow}
          </div>
          <h1 className="text-4xl font-light tracking-tight md:text-6xl">
            {document.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/65 md:text-lg">
            {document.intro}
          </p>
          <p className="mt-4 text-sm text-foreground/45">
            Última actualização: 16 de dezembro de 2026
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Nesta página" className="lg:sticky lg:top-8 lg:self-start">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-foreground/45">
              Nesta página
            </p>
            <ul className="space-y-2 border-l border-border/60 pl-4">
              {document.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm leading-relaxed text-foreground/60 transition-colors hover:text-primary-readable"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="max-w-3xl space-y-10">
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-8 border-b border-border/40 pb-8 last:border-0"
              >
                <h2 className="text-xl font-normal tracking-tight md:text-2xl">
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-sm leading-7 text-foreground/70 md:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-foreground/70 md:text-base">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="rounded-2xl border border-primary/15 bg-primary/5 p-5 md:p-6">
              <p className="text-sm leading-6 text-foreground/70">
                {isPrivacy
                  ? "Nota: esta página descreve as funcionalidades actualmente implementadas. Os dados oficiais do responsável pelo tratamento e os contactos institucionais serão publicados quando forem confirmados."
                  : "Esta página não substitui aconselhamento jurídico. Os dados da entidade responsável e os contactos oficiais serão acrescentados quando forem confirmados."}
              </p>
            </div>
          </article>
        </div>
      </main>

      <footer className="border-t border-border/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-foreground/50 md:flex-row md:items-center md:justify-between md:px-8">
          <span>© 2026 {SITE.name}</span>
          <nav aria-label="Documentos legais" className="flex gap-5">
            <Link
              to="/privacy"
              aria-current={isPrivacy ? "page" : undefined}
              className="transition-colors hover:text-foreground"
            >
              Privacidade
            </Link>
            <Link
              to="/terms"
              aria-current={!isPrivacy ? "page" : undefined}
              className="transition-colors hover:text-foreground"
            >
              Termos de Utilização
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default LegalPage;
