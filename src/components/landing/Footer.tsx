import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { RevealLine, MagneticWrap } from "./ScrollAnimations";
import { SITE, hasContactChannel } from "@/lib/site";

const platformLinks = [
  { label: "O EDU", href: "#edu" },
  { label: "Disciplinas", href: "#disciplinas" },
  { label: "Para quem", href: "#para-quem" },
  { label: "Escolas", href: "#escolas" },
];

const resourceLinks = [
  { label: "Como funciona", href: "#processo" },
  { label: "Impacto", href: "#impacto" },
  { label: "Guias rápidos", href: "#recursos" },
  { label: "Perguntas frequentes", href: "#faq" },
];

const socials = [
  { key: "facebook", label: "Facebook", icon: Facebook, href: SITE.social.facebook },
  { key: "instagram", label: "Instagram", icon: Instagram, href: SITE.social.instagram },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin, href: SITE.social.linkedin },
  { key: "youtube", label: "YouTube", icon: Youtube, href: SITE.social.youtube },
].filter((social) => social.href);

const Footer = () => {
  const canContact = hasContactChannel();

  return (
    <footer className="relative py-12 md:py-16 px-5 md:px-8">
      <RevealLine className="mb-10 md:mb-12" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 items-start">
          {/* Logo */}
          <div className="col-span-2 lg:col-span-1">
            <a
              href="#top"
              className="text-sm tracking-[0.2em] uppercase font-light text-foreground"
            >
              Mentor <span className="text-primary">Digital</span>
            </a>
            <p className="mt-3 text-sm md:text-base font-light text-foreground/70 leading-[1.8] max-w-xs">
              Plataforma de aprendizagem personalizada para Angola. Aprende com
              EDU — o teu educador digital.
            </p>

            {socials.length > 0 && (
              <div className="flex items-center gap-2 mt-5">
                {socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="w-8 h-8 rounded-full border border-border/60 flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    <social.icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Plataforma */}
          <nav aria-label="Plataforma">
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/60 font-light block mb-3">
              Plataforma
            </span>
            {platformLinks.map((link) => (
              <MagneticWrap key={link.label}>
                <a
                  href={link.href}
                  className="block text-sm md:text-base font-light text-foreground/70 hover:text-foreground transition-colors duration-500 mb-2 py-0.5"
                >
                  {link.label}
                </a>
              </MagneticWrap>
            ))}
          </nav>

          {/* Recursos */}
          <nav aria-label="Recursos">
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/60 font-light block mb-3">
              Recursos
            </span>
            {resourceLinks.map((link) => (
              <MagneticWrap key={link.label}>
                <a
                  href={link.href}
                  className="block text-sm md:text-base font-light text-foreground/70 hover:text-foreground transition-colors duration-500 mb-2 py-0.5"
                >
                  {link.label}
                </a>
              </MagneticWrap>
            ))}
          </nav>

          {/* Contacto */}
          <div className="col-span-2 lg:col-span-1">
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/60 font-light block mb-3">
              Contacto
            </span>

            {SITE.email && (
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 text-sm font-light text-foreground/70 hover:text-foreground transition-colors mb-2"
              >
                <Mail className="w-3.5 h-3.5 text-primary/60" />
                {SITE.email}
              </a>
            )}
            {SITE.phone && (
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm font-light text-foreground/70 hover:text-foreground transition-colors mb-2"
              >
                <Phone className="w-3.5 h-3.5 text-primary/60" />
                {SITE.phone}
              </a>
            )}
            {SITE.address && (
              <p className="flex items-start gap-2 text-sm font-light text-foreground/70 mb-2">
                <MapPin className="w-3.5 h-3.5 text-primary/60 mt-1 flex-shrink-0" />
                {SITE.address}
              </p>
            )}

            {!canContact && (
              <p className="text-sm font-light text-foreground/50 leading-relaxed">
                {/* TODO(conteúdo): publicar e-mail e telefone oficiais. */}
                Contacto institucional em breve.
              </p>
            )}

            <a
              href="#escolas"
              className="inline-flex items-center gap-2 mt-4 text-[10px] tracking-[0.2em] uppercase font-light text-primary-foreground bg-primary rounded-full px-4 py-2 hover:opacity-90 transition-opacity"
            >
              Falar com a escola
            </a>
          </div>
        </div>

        <div className="mt-10 md:mt-12 pt-6 border-t border-border/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-xs md:text-sm font-light text-foreground/60">
            © 2026 {SITE.name}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {/* TODO(conteúdo): criar páginas de Privacidade e Termos antes do lançamento público. */}
            <span
              className="text-xs font-light text-foreground/55 cursor-not-allowed"
              title="Documento ainda não publicado"
            >
              Privacidade (em breve)
            </span>
            <span
              className="text-xs font-light text-foreground/55 cursor-not-allowed"
              title="Documento ainda não publicado"
            >
              Termos (em breve)
            </span>
            <span className="text-xs font-light text-foreground/60">
              Multiverse Development
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
