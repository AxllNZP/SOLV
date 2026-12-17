import type { Locale } from "../lib/site";

export interface Project {
  id: string;
  /** Se muestra en la portada. */
  home: boolean;
  /** Fuera de la página de proyectos; la de seguridad IA aún puede enlazarlo. */
  hidden?: boolean;
  name: Record<Locale, string>;
  text: Record<Locale, string>;
  tags: string[];
  /** Solo se enlaza código o producto que se puede publicar tal como está. */
  url?: string;
  link?: "code" | "product";
  /** Texto del botón principal de un producto que se puede usar ya. */
  cta?: Record<Locale, string>;
}

export const PROJECTS: Project[] = [
  {
    id: "docucompare",
    home: false,
    name: { es: "El Comparinizador", en: "DocuCompare" },
    text: {
      es: "Compara dos versiones de un documento y muestra qué cambió, con OCR para páginas escaneadas.",
      en: "Compares two versions of a document and shows what changed, with OCR for scanned pages.",
    },
    tags: ["OCR", "Cloudflare Workers AI"],
    url: "https://comparinizador.solv.quest",
    link: "product",
    cta: { es: "Abrir El Comparinizador", en: "Open DocuCompare" },
  },
  {
    id: "fba",
    home: false,
    name: { es: "Calculadora de beneficio Amazon FBA", en: "Amazon FBA profit calculator" },
    text: {
      es: "Estima comisiones, tarifas, margen y retorno por unidad para vendedores de Amazon US.",
      en: "Estimates fees, margin and return per unit for Amazon US sellers.",
    },
    tags: ["Amazon US"],
    url: "https://amazon-fba.solv.quest",
    link: "product",
    cta: { es: "Abrir calculadora FBA", en: "Open FBA calculator" },
  },
  {
    id: "agent-lab",
    home: true,
    name: { es: "Laboratorio de seguridad de un agente de IA", en: "AI agent security lab" },
    text: {
      es: "Pruebas de inyección de instrucciones y fuga de información contra un agente con herramientas, con los resultados y sus límites documentados.",
      en: "Prompt injection and information leak tests against a tool-using agent, with results and their limits written down.",
    },
    tags: ["Ollama", "Qwen", "Prompt injection"],
    url: "https://github.com/AxllNZP/ai-agent-security-lab",
    link: "code",
  },
  {
    id: "document-desk",
    home: true,
    name: { es: "Mesa de partes digital", en: "Digital document desk" },
    text: {
      es: "Sistema para registrar documentos, derivarlos entre áreas y consultar su historial.",
      en: "A system to register documents, route them between departments and look up their history.",
    },
    tags: ["Java", "Spring Boot", "PostgreSQL", "Angular"],
    url: "https://github.com/AxllNZP/sgd-backend",
    link: "code",
  },
  {
    id: "whatsapp-stock",
    home: true,
    name: { es: "Bot de stock por WhatsApp", en: "WhatsApp stock bot" },
    text: {
      es: "Prototipo de asistente que responde consultas de inventario por WhatsApp.",
      en: "Prototype assistant that answers inventory questions over WhatsApp.",
    },
    tags: ["Python", "Flask", "SQLite"],
    url: "https://github.com/AxllNZP/TIA-MARY",
    link: "code",
  },
  {
    id: "appointments",
    home: false,
    hidden: true,
    name: { es: "Citas médicas", en: "Medical appointments" },
    text: {
      es: "Sistema de citas con distintos roles de usuario.",
      en: "An appointment system with separate user roles.",
    },
    tags: ["Java", "Spring Boot", "PostgreSQL", "Angular"],
  },
  {
    id: "red-team-lab",
    home: false,
    hidden: true,
    name: { es: "Laboratorio de red teaming de chatbots", en: "Chatbot red teaming lab" },
    text: {
      es: "Pruebas automatizadas contra un chatbot vulnerable a propósito, con informe de resultados.",
      en: "Automated tests against a deliberately vulnerable chatbot, with a results report.",
    },
    tags: ["Promptfoo", "Garak"],
    url: "https://github.com/AxllNZP/ai-red-team-lab/tree/main",
    link: "code",
  },
];
