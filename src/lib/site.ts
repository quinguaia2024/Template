/**
 * Dados institucionais centralizados.
 *
 * TODO(conteúdo): preencher com os dados oficiais antes do lançamento público.
 * Enquanto estiverem vazios, a interface mostra o estado "em breve" em vez de
 * inventar contactos ou links.
 */
export interface SiteInfo {
  name: string;
  productName: string;
  country: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
}

export const SITE: SiteInfo = {
  name: "Mentor Digital",
  productName: "EDU",
  country: "Angola",
  // TODO: e-mail oficial (ex.: geral@dominio.ao)
  email: "",
  // TODO: telefone/WhatsApp em formato internacional (ex.: +244 9xx xxx xxx)
  phone: "",
  // TODO: endereço oficial
  address: "",
  // TODO: URL canónica do site (ex.: https://mentordigital.ao)
  url: "",
  social: {
    // TODO: preencher com os perfis oficiais
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
};

/** True quando já existe pelo menos um canal de contacto preenchido. */
export const hasContactChannel = () => Boolean(SITE.email || SITE.phone);
