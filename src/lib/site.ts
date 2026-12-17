export const SITE_NAME: string = "SOLV QUEST";
export const SITE_URL: string = "https://solv.quest";
export const CONTACT_EMAIL: string = "contact@solv.quest";
export const GMAIL_COMPOSE_URL: string = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;
export const WEB3FORMS_URL: string = "https://api.web3forms.com/submit";
export const WEB3FORMS_ACCESS_KEY: string = "87625477-5283-42f2-ad56-fce272d8041d";
export const ADSENSE_CLIENT: string = "ca-pub-6708132675087655";
export const COMPARINIZADOR_URL: string = "https://comparinizador.solv.quest";
export const AMAZON_FBA_URL: string = "https://amazon-fba.solv.quest";
export const AI_SECURITY_PATH = "/ai-security";
export const FOUNDER_NAME: string = "Axell Zurita";
export const GITHUB_URL: string = "https://github.com/AxllNZP";
export const LINKEDIN_URL: string = "https://www.linkedin.com/in/axell-zurita-a7502b343/";
export const LAST_UPDATED: string = "13 de diciembre de 2026";

export type Locale = "es" | "en";

const esCopy = {
  intro: { skip: "Omitir" },
  meta: { homeTitle: "SOLV QUEST | Automatización y sistemas a medida" },
  nav: {
    primary: "Navegación principal",
    tools: "Herramientas",
    projects: "Proyectos",
    guides: "Guías",
    about: "Quién soy",
    services: "Servicios",
    aiSecurity: "Seguridad IA",
    contact: "Contacto",
    menu: "Abrir menú",
    close: "Cerrar menú",
    switchLabel: "Cambiar idioma",
  },
  hero: {
    title: "Automatizo las tareas repetitivas de tu negocio",
    text: "Desarrollo sistemas, automatizaciones y bots a la medida de cómo trabajas. Soy SOLV QUEST, una marca independiente desde Perú.",
    ctaPrimary: "Cuéntame qué necesitas",
    ctaSecondary: "Mira lo que he construido",
    toolsLabel: "Herramientas gratis:",
    badge: "Webs · Micro-SaaS · Sistemas · Seguridad IA",
    fbaShort: "Calculadora FBA",
  },
  capabilities: {
    title: "Qué construyo",
    items: [
      { title: "Sistemas y seguridad de IA", text: "Sistemas con varias partes que tienen que funcionar juntas, y pruebas de seguridad para asistentes de IA.", cta: "Ver seguridad IA" },
      { title: "Páginas web", text: "La página de tu negocio, con citas por WhatsApp y dominio propio.", cta: "Ver planes" },
      { title: "Micro-SaaS y microservicios", text: "Herramientas y servicios pequeños que resuelven una tarea concreta.", cta: "Probar las herramientas" },
    ],
    systemParts: ["Usuarios, datos e integraciones", "Automatizaciones y bots", "Prompt injection y jailbreak"],
  },
  problems: {
    title: "¿Te suena alguno de estos?",
    intro: "Ejemplos de lo que puedo construir para un gimnasio, una tienda o cualquier negocio pequeño.",
    solutionLabel: "Puedo construir",
    items: [
      { problem: "Llevas socios, citas o pedidos en papel o en Excel", solution: "Un sistema web para registrarlos y consultarlos." },
      { problem: "Se te pasan cobros o vencimientos", solution: "Avisos automáticos de pagos y fechas." },
      { problem: "Respondes lo mismo por WhatsApp todo el día", solution: "Un bot que responde consultas frecuentes o de stock." },
      { problem: "Copias datos de un programa a otro", solution: "Una conexión automática entre ambos." },
    ],
    note: "Los servicios de terceros que tengan coste (alojamiento, mensajería) se informan antes de empezar.",
    cta: "Cuéntame qué necesitas",
  },
  projects: {
    title: "Proyectos",
    intro: "Trabajo propio que puedes revisar. Ninguno es un encargo de clientes.",
    badge: "Proyecto personal",
    code: "Ver código",
    product: "Abrir",
    all: "Ver todos los proyectos",
    pageTitle: "Proyectos personales",
    pageIntro: "Herramientas, sistemas y laboratorios que he construido para aprender y para resolver problemas concretos.",
  },
  webPages: {
    title: "Páginas web para tu negocio",
    intro: "Tu propia página con citas por WhatsApp y dominio .com incluido el primer año.",
    offer: "Precio de lanzamiento para los primeros 5 clientes, a cambio de mostrar tu web como ejemplo y dejar un comentario.",
    recommended: "Recomendado",
    regular: "Precio normal",
    plans: [
      {
        name: "Esencial",
        was: "S/ 350",
        price: "S/ 250",
        items: [
          "Servicios, horario, quién atiende y mapa de 1 sede",
          "Citas por WhatsApp",
          "Galería de 6 fotos y animaciones básicas"
        ],
        upkeep: "Mantenimiento opcional: S/ 30 al mes"
      },
      {
        name: "Profesional",
        was: "S/ 700",
        price: "S/ 450",
        items: [
          "Animaciones de tus servicios y horario en vivo",
          "Cotizador o guía para tu cliente",
          "Hasta 2 sedes, 12 fotos, promociones y preguntas"
        ],
        upkeep: "Mantenimiento opcional: S/ 30 al mes"
      },
      {
        name: "Premium",
        was: "S/ 1,200",
        price: "S/ 800",
        items: [
          "Todo lo del Profesional y un simulador ilustrado",
          "Hasta 3 sedes y 30 fotos",
          "Ayuda con tu perfil de Google Maps"
        ],
        upkeep: "Mantenimiento opcional: S/ 60 al mes"
      }
    ],
    note: "Precios en soles peruanos (S/). 50 % de adelanto. Desde el segundo año pagas la renovación del dominio. Tienda virtual, cobros en línea y sistemas con base de datos se cotizan aparte.",
    cta: "Quiero mi página",
    demo: "Ver un ejemplo sencillo",
    demoNote: "El ejemplo es solo una muestra de lo que se puede hacer. No es un trabajo de cliente, ni el resultado final de tu página, ni representa un plan en particular."
  },
  aiTeaser: {
    title: "¿Tu chatbot puede ser manipulado?",
    text: "Pruebo chatbots y asistentes con IA contra prompt injection (instrucciones escondidas que cambian su comportamiento), jailbreak (saltarse sus límites) y fuga de información. Las pruebas las hago yo y te entrego un informe con lo encontrado.",
    scope: "Evaluación de alcance limitado, con tu autorización por escrito. No incluye corregir los fallos. Especialización en desarrollo.",
    cta: "Solicitar evaluación",
    checks: ["Prompt injection", "Jailbreak", "Fuga de información"],
  },
  tools: {
    title: "Herramientas que ya puedes usar",
    docu: {
      name: "El Comparinizador",
      tagline: "Encuentra qué cambió entre dos versiones de un documento.",
      description:
        "Compara PDF, DOCX, TXT y MD lado a lado o en diff unificado, con OCR para páginas escaneadas y exportación del informe en HTML o TXT.",
      privacy:
        "La comparación estándar se ejecuta en tu navegador. El análisis con IA es opcional y, solo con tu consentimiento, envía los fragmentos de texto seleccionados a Cloudflare Workers AI.",
      cta: "Abrir El Comparinizador",
      meta: "Gratis · EN / ES",
      specimenTitle: "contrato_v1 → contrato_v2",
      specimenNote: "Demostración ilustrativa con texto de ejemplo. No compara tus archivos.",
      original: "Original",
      modified: "Modificado",
      changes: "2 cambios",
      replay: "Repetir demostración",
      removed: "Eliminado",
      added: "Añadido",
      lines: [
        { before: "4.1 El pago vence a los ", old: "30 días", new: "45 días", after: " de la factura." },
        { before: "4.2 Cualquiera de las partes puede resolver con ", old: "60 días", new: "30 días", after: " de aviso." },
      ],
      unchanged: "4.3 Las notificaciones se envían por escrito.",
    },
    fba: {
      name: "Amazon FBA Profit & Fee Calculator (2026)",
      tagline: "Cuánto queda realmente por cada unidad vendida.",
      description:
        "Estima comisiones, tarifas FBA, margen neto y ROI para vendedores de Amazon US con las tarifas de 2026. Es una estimación: no sustituye los informes oficiales de Amazon.",
      cta: "Abrir calculadora FBA",
      meta: "Gratis · EN / ES · Amazon US",
      ledgerLabel: "Cómo se llega al beneficio",
      ledger: ["Precio de venta", "Comisión por referencia", "Tarifas FBA", "Costes de tu producto"],
      result: "Beneficio por unidad",
      exampleNote: "Ejemplo ilustrativo con los valores iniciales de la calculadora: venta de $29.99, categoría «Everything Else», 12 oz, temporada alta. Las tarifas FBA incluyen recargo y almacenamiento; tus costes, $3 de publicidad.",
    },
    roi: {
      name: "Calculadora de ROI de automatización",
      text: "Estima si automatizar una tarea repetitiva compensa lo que cuesta.",
      cta: "Calcular ROI",
      chartLabel: "Esquema: el ahorro acumulado crece hasta cubrir el coste inicial.",
      setup: "Coste inicial",
      payback: "Recuperación",
    },
  },
  dataFlow: {
    title: "A dónde van tus datos",
    intro: "No todo se queda en tu dispositivo. Esto es lo que se procesa en el navegador y lo que sale de él.",
    localLabel: "En tu navegador",
    externalLabel: "Sale de tu navegador",
    rows: [
      { what: "El Comparinizador, comparación estándar", detail: "Lectura de archivos, OCR y comparación.", local: true },
      { what: "El Comparinizador, análisis con IA (opcional)", detail: "Los fragmentos de texto seleccionados van a Cloudflare Workers AI, solo si lo aceptas.", local: false },
      { what: "Calculadoras FBA y ROI", detail: "Las cifras que introduces se calculan en tu dispositivo.", local: true },
      { what: "Formulario de contacto", detail: "Nombre, correo y mensaje se envían mediante Web3Forms.", local: false },
      { what: "Alojamiento y medición", detail: "El sitio se sirve desde Cloudflare, que también mide las visitas sin cookies.", local: false },
    ],
    policy: "Leer la política de privacidad",
  },
  founder: {
    title: "Soy Axell Zurita. Construyo herramientas y sistemas.",
    name: FOUNDER_NAME,
    role: "Desarrollador independiente · SOLV QUEST",
    bio: [
      "Estudio Ingeniería de Sistemas en la UTP y me centro en automatización de procesos, ciberseguridad y seguridad de la inteligencia artificial (AI Security).",
      "SOLV QUEST es mi marca independiente: aquí publico lo que construyo, explico qué hace con tus datos y recibo consultas.",
    ],
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Correo",
    emailSubject: "Contacto desde SOLV QUEST",
  },
  methodology: {
    title: "Cómo trabajo",
    faqTitle: "Preguntas frecuentes",
    steps: [
      { title: "Diagnóstico", text: "Ubico dónde se pierde el tiempo y qué conviene automatizar primero." },
      { title: "Diseño mínimo", text: "La solución más simple que resuelve el problema." },
      { title: "Desarrollo", text: "Entregas cortas y verificables, integradas con tus sistemas." },
      { title: "Despliegue y soporte", text: "Publicación y ajustes posteriores." },
    ],
  },
  faq: [
    {
      q: "¿Cuánto tarda una automatización a medida?",
      a: "Depende del alcance. Primero entiendo el problema y después te doy un plazo y un precio por escrito, antes de empezar.",
    },
    {
      q: "¿Mis datos se envían a algún servidor?",
      a: "Depende de la función. La comparación estándar de documentos y las calculadoras se ejecutan en tu navegador. El análisis con IA de El Comparinizador (opcional y con consentimiento) y el formulario de contacto sí envían datos, y Cloudflare mide las visitas sin cookies.",
    },
    {
      q: "¿Por qué las herramientas son gratuitas?",
      a: "Cuestan muy poco de alojar y muestran cómo trabajo. No necesitas cuenta ni tarjeta.",
    },
    {
      q: "¿Qué tan precisos son los cálculos de FBA y la comparación de documentos?",
      a: "La calculadora FBA usa las tarifas publicadas por Amazon para 2026; es una estimación y no sustituye tu informe oficial. El Comparinizador compara solo texto (no imágenes ni formato). El OCR de páginas escaneadas se ejecuta en el navegador y puede equivocarse, así que verifica cifras, fechas y nombres.",
    },
  ],
  contact: {
    title: "Escríbeme",
    text: "Cuéntame qué tarea te quita tiempo o qué quieres construir.",
    gmail: "Abrir en Gmail Web",
    gmailSubject: "Consulta para SOLV QUEST",
    copy: "Copiar correo",
    copied: "Copiado",
    form: {
      name: "Nombre / Negocio",
      namePlaceholder: "Tu nombre o el de tu negocio",
      email: "Correo electrónico",
      emailPlaceholder: "tu@correo.com",
      message: "Tu consulta o proyecto",
      messagePlaceholder: "¿Qué proceso te quita tiempo o qué quieres construir?",
      submit: "Enviar mensaje",
      sending: "Enviando…",
      success: "Mensaje enviado. Te responderé pronto.",
      error: "No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo, o escribe al correo.",
      subject: "Nueva consulta desde solv.quest",
      legalBefore: "Al enviar este formulario aceptas la ",
      legalLink: "Política de Privacidad",
      legalAfter: ". Uso tus datos únicamente para responder tu consulta.",
    },
  },
  footer: {
    description: "Marca independiente desde Perú: automatizaciones, sistemas a medida y herramientas web.",
    rights: "Todos los derechos reservados.",
    toolsTitle: "Herramientas",
    siteTitle: "Sitio",
    servicesTitle: "Servicios",
    customWork: "Trabajo a medida",
    projects: "Proyectos",
    legalTitle: "Legal",
    home: "Inicio",
    guides: "Guías",
    aiSecurity: "Seguridad en IA",
    roi: "Calculadora de ROI",
    privacy: "Política de Privacidad",
    terms: "Términos de Uso",
    cookies: "Política de Cookies",
  },
};

export type SiteCopy = typeof esCopy;

export const COPY: Record<Locale, SiteCopy> = {
  es: esCopy,
  en: {
    intro: { skip: "Skip" },
    meta: { homeTitle: "SOLV QUEST | Automation and custom systems" },
    nav: {
      primary: "Main navigation",
      tools: "Tools",
      projects: "Projects",
      guides: "Guides",
      about: "About",
      services: "Services",
      aiSecurity: "AI Security",
      contact: "Contact",
      menu: "Open menu",
      close: "Close menu",
      switchLabel: "Switch language",
    },
    hero: {
      title: "I automate your business's repetitive tasks",
      text: "I build systems, automations and bots around the way you work. SOLV QUEST is an independent brand based in Peru.",
      ctaPrimary: "Tell me what you need",
      ctaSecondary: "See what I've built",
      toolsLabel: "Free tools:",
      badge: "Web · Micro-SaaS · Systems · AI Security",
      fbaShort: "FBA calculator",
    },
    capabilities: {
      title: "What I build",
      items: [
        { title: "Systems and AI security", text: "Systems whose parts have to work together, and security testing for AI assistants.", cta: "See AI security" },
        { title: "Websites", text: "Your business website, with WhatsApp bookings and its own domain.", cta: "See plans" },
        { title: "Micro-SaaS and microservices", text: "Small tools and services that solve one specific task.", cta: "Try the tools" },
      ],
      systemParts: ["Users, data and integrations", "Automations and bots", "Prompt injection and jailbreaks"],
    },
    problems: {
      title: "Does any of this sound familiar?",
      intro: "Examples of what I can build for a gym, a shop or any small business.",
      solutionLabel: "I can build",
      items: [
        { problem: "Members, bookings or orders live on paper or in Excel", solution: "A web system to record and look them up." },
        { problem: "Payments and due dates slip through", solution: "Automatic payment and date reminders." },
        { problem: "You answer the same WhatsApp questions all day", solution: "A bot for common and stock questions." },
        { problem: "You copy data from one program to another", solution: "An automatic link between them." },
      ],
      note: "Third-party services with a cost (hosting, messaging) are stated before we start.",
      cta: "Tell me what you need",
    },
    projects: {
      title: "Projects",
      intro: "My own work, for you to look at. None of it was commissioned by clients.",
      badge: "Personal project",
      code: "View code",
      product: "Open",
      all: "See all projects",
      pageTitle: "Personal projects",
      pageIntro: "Tools, systems and labs I have built to learn and to solve specific problems.",
    },
    webPages: {
      title: "Websites for your business",
      intro: "Your own website with bookings over WhatsApp and a .com domain included for the first year.",
      offer: "Launch price for the first 5 clients, in exchange for showing your site as an example and leaving a comment.",
      recommended: "Recommended",
      regular: "Regular price",
      plans: [
        {
          name: "Essential",
          was: "S/ 350",
          price: "S/ 250",
          items: [
            "Services, hours, who attends and a map for 1 location",
            "Bookings over WhatsApp",
            "6-photo gallery and basic animations"
          ],
          upkeep: "Optional maintenance: S/ 30 a month"
        },
        {
          name: "Professional",
          was: "S/ 700",
          price: "S/ 450",
          items: [
            "Animations of your services and live opening hours",
            "Quote builder or guide for your customers",
            "Up to 2 locations, 12 photos, offers and FAQ"
          ],
          upkeep: "Optional maintenance: S/ 30 a month"
        },
        {
          name: "Premium",
          was: "S/ 1,200",
          price: "S/ 800",
          items: [
            "Everything in Professional plus an illustrated simulator",
            "Up to 3 locations and 30 photos",
            "Help with your Google Maps profile"
          ],
          upkeep: "Optional maintenance: S/ 60 a month"
        }
      ],
      note: "Prices are in Peruvian soles (S/). 50% paid up front. From the second year you pay the domain renewal. Online stores, online payments and database systems are quoted separately.",
      cta: "I want my website",
      demo: "See a simple example (in Spanish)",
      demoNote: "The example is only a sample of what can be done. It is not client work, not the final result for your site, and does not represent any particular plan."
    },
    aiTeaser: {
      title: "Can your chatbot be manipulated?",
      text: "I test AI chatbots and assistants for prompt injection (hidden instructions that change their behavior), jailbreaks (getting past their limits) and information leaks. I run the tests myself and give you a report of what I find.",
      scope: "Limited-scope assessment, with your written authorization. Fixing the issues is not included. Specialization in progress.",
      cta: "Request an assessment",
      checks: ["Prompt injection", "Jailbreak", "Information leaks"],
    },
    tools: {
      title: "Tools you can use now",
      docu: {
        name: "DocuCompare",
        tagline: "Find what changed between two versions of a document.",
        description:
          "Compare PDF, DOCX, TXT and MD side by side or as a unified diff, with OCR for scanned pages and report export to HTML or TXT.",
        privacy:
          "The standard comparison runs in your browser. AI analysis is optional and, only with your consent, sends the selected text fragments to Cloudflare Workers AI.",
        cta: "Open DocuCompare",
        meta: "Free · EN / ES",
        specimenTitle: "contract_v1 → contract_v2",
        specimenNote: "Illustrative demo with sample text. It does not compare your files.",
        original: "Original",
        modified: "Modified",
        changes: "2 changes",
        replay: "Replay demo",
        removed: "Removed",
        added: "Added",
        lines: [
          { before: "4.1 Payment is due ", old: "30 days", new: "45 days", after: " after invoicing." },
          { before: "4.2 Either party may terminate with ", old: "60 days'", new: "30 days'", after: " notice." },
        ],
        unchanged: "4.3 Notices must be sent in writing.",
      },
      fba: {
        name: "Amazon FBA Profit & Fee Calculator (2026)",
        tagline: "What you actually keep on each unit sold.",
        description:
          "Estimate referral fees, FBA fees, net margin and ROI for Amazon US sellers using 2026 rates. It is an estimate and does not replace Amazon's official reports.",
        cta: "Open FBA calculator",
        meta: "Free · EN / ES · Amazon US",
        ledgerLabel: "How profit is worked out",
        ledger: ["Sale price", "Referral fee", "FBA fees", "Your product costs"],
        result: "Profit per unit",
        exampleNote: "Illustrative example using the calculator's starting values: $29.99 sale, Everything Else category, 12 oz, peak season. FBA fees include surcharge and storage; your costs include $3 of ads.",
      },
      roi: {
        name: "Automation ROI calculator",
        text: "Estimate whether automating a repetitive task pays for itself.",
        cta: "Calculate ROI",
        chartLabel: "Schematic: accumulated savings grow until they cover the setup cost.",
        setup: "Setup cost",
        payback: "Payback",
      },
    },
    dataFlow: {
      title: "Where your data goes",
      intro: "Not everything stays on your device. This is what is processed in the browser and what leaves it.",
      localLabel: "In your browser",
      externalLabel: "Leaves your browser",
      rows: [
        { what: "DocuCompare, standard comparison", detail: "File reading, OCR and comparison.", local: true },
        { what: "DocuCompare, AI analysis (optional)", detail: "Selected text fragments go to Cloudflare Workers AI, only if you accept.", local: false },
        { what: "FBA and ROI calculators", detail: "The figures you enter are calculated on your device.", local: true },
        { what: "Contact form", detail: "Name, email and message are sent through Web3Forms.", local: false },
        { what: "Hosting and measurement", detail: "The site is served by Cloudflare, which also measures visits without cookies.", local: false },
      ],
      policy: "Read the privacy policy",
    },
    founder: {
      title: "I'm Axell Zurita. I build tools and systems.",
      name: FOUNDER_NAME,
      role: "Independent developer · SOLV QUEST",
      bio: [
        "I study Systems Engineering at UTP and focus on process automation, cybersecurity and AI Security.",
        "SOLV QUEST is my independent brand: I publish what I build, explain what it does with your data and take inquiries.",
      ],
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      emailSubject: "Contact from SOLV QUEST",
    },
    methodology: {
      title: "How I work",
      faqTitle: "Frequently asked questions",
      steps: [
        { title: "Diagnosis", text: "I find where time is lost and what is worth automating first." },
        { title: "Minimal design", text: "The simplest solution that solves the problem." },
        { title: "Development", text: "Short, verifiable deliveries integrated with your systems." },
        { title: "Deployment and support", text: "Release and follow-up adjustments." },
      ],
    },
    faq: [
      {
        q: "How long does a custom automation take?",
        a: "It depends on scope. First I understand the problem, then I give you a timeline and a price in writing before starting.",
      },
      {
        q: "Is my data sent to any server?",
        a: "It depends on the feature. Standard document comparison and the calculators run in your browser. DocuCompare's AI analysis (optional, with consent) and the contact form do send data, and Cloudflare measures visits without cookies.",
      },
      {
        q: "Why are the tools free?",
        a: "They cost very little to host and show how I work. You need no account or card.",
      },
      {
        q: "How accurate are the FBA calculations and document comparisons?",
        a: "The FBA calculator uses Amazon's published 2026 rates; it is an estimate and does not replace your official report. DocuCompare compares text only (not images or formatting). OCR for scanned pages runs in the browser and can make mistakes, so check figures, dates and names.",
      },
    ],
    contact: {
      title: "Get in touch",
      text: "Tell me which task is eating your time, or what you want to build.",
      gmail: "Open in Gmail Web",
      gmailSubject: "Inquiry for SOLV QUEST",
      copy: "Copy email",
      copied: "Copied",
      form: {
        name: "Name / Business",
        namePlaceholder: "Your name or your business's",
        email: "Email address",
        emailPlaceholder: "you@email.com",
        message: "Your question or project",
        messagePlaceholder: "Which process is eating your time, or what do you want to build?",
        submit: "Send message",
        sending: "Sending…",
        success: "Message sent. I will reply soon.",
        error: "The message could not be sent. Check your connection and try again, or send an email.",
        subject: "New inquiry from solv.quest",
        legalBefore: "By submitting this form, you agree to the ",
        legalLink: "Privacy Policy",
        legalAfter: ". I use your details solely to respond to your inquiry.",
      },
    },
    footer: {
      description: "An independent brand from Peru: automations, custom systems and web tools.",
      rights: "All rights reserved.",
      toolsTitle: "Tools",
      siteTitle: "Site",
      servicesTitle: "Services",
      customWork: "Custom work",
      projects: "Projects",
      legalTitle: "Legal",
      home: "Home",
      guides: "Guides",
      aiSecurity: "AI Security",
      roi: "ROI calculator",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      cookies: "Cookie Policy",
    },
  },
};

export type LegalPageKey = "privacy" | "terms" | "cookies";
export type LegalSegment = string | { label: string; href: string };

export interface LegalListItem {
  lead?: string;
  content: LegalSegment[];
}

export type LegalBlock =
  | { type: "p"; content: LegalSegment[] }
  | { type: "h2"; text: string }
  | { type: "ul"; items: LegalListItem[] };

export interface LegalDocument {
  title: string;
  blocks: LegalBlock[];
}

export interface LegalCopy {
  updatedLabel: string;
  updatedDate: string;
  pages: Record<LegalPageKey, LegalDocument>;
}

const MAIL: LegalSegment = { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` };
const COMPARINIZADOR_LINK: LegalSegment = { label: COMPARINIZADOR_URL, href: COMPARINIZADOR_URL };
const AMAZON_FBA_LINK: LegalSegment = { label: AMAZON_FBA_URL, href: AMAZON_FBA_URL };

const esLegal: LegalCopy = {
  updatedLabel: "Última actualización",
  updatedDate: "13 de diciembre de 2026",
  pages: {
    privacy: {
      title: "Política de Privacidad",
      blocks: [
        { type: "p", content: [`Esta política explica qué datos se tratan cuando visitas ${SITE_URL} o me escribes.`] },
        { type: "h2", text: "1. Responsable" },
        { type: "p", content: [`${SITE_NAME} es la marca independiente de ${FOUNDER_NAME}, persona natural en Perú; no es una empresa constituida. Dirección: San Juan de Miraflores, Lima, Perú. Para cualquier consulta sobre privacidad, escribe a `, MAIL, "."] },
        { type: "h2", text: "2. Herramientas que se ejecutan en tu navegador" },
        { type: "p", content: ["Las calculadoras y la comparación estándar de documentos se procesan en tu dispositivo. La excepción es el análisis con IA de El Comparinizador: es opcional y, solo si lo aceptas, envía fragmentos de texto a Cloudflare Workers AI. Cada herramienta publicada en su propio subdominio tiene su propia política."] },
        { type: "h2", text: "3. Formulario de contacto y correo" },
        {
          type: "ul",
          items: [
            { lead: "Datos: ", content: ["tu nombre o el de tu negocio, tu correo y el contenido de tu mensaje."] },
            { lead: "Finalidad: ", content: ["responderte y preparar una propuesta. No envío publicidad ni vendo tus datos."] },
            { lead: "Envío: ", content: ["el formulario usa Web3Forms (api.web3forms.com), que entrega el mensaje a ", MAIL, " a través de un proveedor de correo."] },
            { lead: "Carácter voluntario: ", content: ["no estás obligado a escribir, pero sin esos datos no puedo responderte."] },
          ],
        },
        { type: "h2", text: "4. Alojamiento y medición" },
        { type: "p", content: ["El sitio se sirve desde Cloudflare, que procesa datos técnicos como la dirección IP para entregar las páginas, protegerlas y registrar errores de red. Cloudflare Web Analytics mide las visitas y el rendimiento sin usar cookies."] },
        { type: "h2", text: "5. Lo que se guarda en tu navegador" },
        {
          type: "ul",
          items: [
            { lead: "solv-locale: ", content: ["el idioma que elegiste. Permanece hasta que borres los datos del sitio."] },
            { lead: "solv-intro-seen: ", content: ["evita repetir la animación de entrada. Se borra al cerrar la pestaña."] },
          ],
        },
        { type: "h2", text: "6. Tratamiento fuera del Perú" },
        { type: "p", content: ["Cloudflare, Web3Forms y el proveedor de correo pueden tratar los datos en otros países."] },
        { type: "h2", text: "7. Conservación" },
        { type: "p", content: ["Guardo las consultas hasta 12 meses desde el último mensaje, salvo que iniciemos un trabajo o una obligación legal exija conservarlas más tiempo."] },
        { type: "h2", text: "8. Tus derechos" },
        { type: "p", content: ["Puedes pedir información, acceso, rectificación, cancelación u oposición al tratamiento de tus datos, y revocar tu consentimiento, escribiendo a ", MAIL, ". Respondo dentro de los plazos de la Ley 29733 y su reglamento. Si consideras que no se atendió tu pedido, puedes reclamar ante la Autoridad Nacional de Protección de Datos Personales."] },
        { type: "h2", text: "9. Cambios en esta política" },
        { type: "p", content: ["Si la web cambia, esta política se actualiza y cambia la fecha de arriba. Consulta también los ", { label: "Términos de Uso", href: "/terminos" }, " o vuelve al ", { label: "inicio", href: "/" }, "."] },
      ],
    },
    terms: {
      title: "Términos de Uso",
      blocks: [
        { type: "p", content: [`Al usar ${SITE_URL} y sus herramientas aceptas estos términos. Si no estás de acuerdo, no uses el sitio.`] },
        { type: "h2", text: "1. Servicio" },
        { type: "p", content: [`${SITE_NAME} es la marca independiente de ${FOUNDER_NAME}. El sitio presenta sus servicios y ofrece:`] },
        {
          type: "ul",
          items: [
            { lead: "El Comparinizador", content: [" (", COMPARINIZADOR_LINK, "): comparación de documentos PDF, DOCX, TXT y MD."] },
            { lead: "Amazon FBA Profit & Fee Calculator (2026)", content: [" (", AMAZON_FBA_LINK, "): calculadora de tarifas FBA, comisiones y beneficio estimado para vendedores de Amazon US."] },
            { lead: "Calculadora de ROI de automatización y guías técnicas", content: [", publicadas en este sitio."] },
            { lead: "Evaluación de seguridad de IA", content: [", de alcance limitado y por encargo."] },
          ],
        },
        { type: "h2", text: "2. Uso permitido" },
        {
          type: "ul",
          items: [
            { content: ["Debes usar el sitio de forma lícita y sin vulnerar derechos de terceros."] },
            { content: ["No está permitido intentar interrumpir, sobrecargar o acceder sin autorización a la infraestructura del sitio."] },
          ],
        },
        { type: "h2", text: "3. Tus archivos y datos" },
        { type: "p", content: ["Las herramientas procesan la información en tu dispositivo y no guardan tus archivos en servidores. La excepción es el análisis con IA de El Comparinizador, que es opcional y envía fragmentos de texto solo si lo aceptas. Eres responsable del contenido que utilizas y de contar con los derechos para ello."] },
        { type: "h2", text: "4. Carácter informativo de los cálculos" },
        { type: "p", content: ["Los cálculos de tarifas, comisiones, beneficio y retorno son estimaciones informativas basadas en las tarifas publicadas y en los datos que introduces. No son asesoramiento financiero, fiscal ni comercial y no sustituyen los informes oficiales de Amazon. Verifica los resultados antes de tomar decisiones."] },
        { type: "h2", text: "5. Trabajos por encargo" },
        { type: "p", content: ["Cada trabajo se acuerda por escrito antes de empezar: alcance, plazo y precio. Las evaluaciones de seguridad requieren la autorización del titular del sistema."] },
        { type: "h2", text: "6. Propiedad intelectual" },
        { type: "p", content: ["El código publicado con una licencia se rige por esa licencia. La marca y los textos del sitio pertenecen a su titular o se usan con autorización."] },
        { type: "h2", text: "7. Enlaces de terceros" },
        { type: "p", content: ["El sitio enlaza a sitios de terceros. No controlo su contenido ni sus políticas. Consulta la ", { label: "Política de Privacidad", href: "/privacidad" }, " y la ", { label: "Política de Cookies", href: "/cookies" }, "."] },
        { type: "h2", text: "8. Exclusión de garantías" },
        { type: "p", content: ["El sitio y las herramientas se ofrecen «tal cual», sin garantía de disponibilidad ininterrumpida o ausencia de errores."] },
        { type: "h2", text: "9. Limitación de responsabilidad" },
        { type: "p", content: [`En la medida permitida por la ley, ${SITE_NAME} no será responsable de daños indirectos derivados del uso o la imposibilidad de uso del sitio y sus herramientas.`] },
        { type: "h2", text: "10. Modificaciones" },
        { type: "p", content: ["Estos términos pueden cambiar; el uso continuado del sitio implica su aceptación."] },
        { type: "h2", text: "11. Contacto" },
        { type: "p", content: ["Para cualquier consulta escribe a ", MAIL, " o vuelve al ", { label: "inicio", href: "/" }, "."] },
      ],
    },
    cookies: {
      title: "Cookies y almacenamiento",
      blocks: [
        { type: "p", content: [`Esta política explica qué guarda ${SITE_URL} en tu navegador.`] },
        { type: "h2", text: "1. Cookies" },
        { type: "p", content: ["Las cookies son pequeños archivos que un sitio guarda en tu dispositivo. Este sitio no usa cookies publicitarias ni de seguimiento."] },
        { type: "h2", text: "2. Almacenamiento del navegador" },
        {
          type: "ul",
          items: [
            { lead: "solv-locale: ", content: ["recuerda el idioma que elegiste, hasta que borres los datos del sitio."] },
            { lead: "solv-intro-seen: ", content: ["evita repetir la animación de entrada, hasta que cierres la pestaña."] },
          ],
        },
        { type: "h2", text: "3. Medición y seguridad" },
        { type: "p", content: ["Cloudflare Web Analytics mide las visitas sin cookies. Como proveedor de alojamiento, Cloudflare podría usar cookies estrictamente necesarias para proteger el sitio."] },
        { type: "h2", text: "4. Cómo borrar estos datos" },
        { type: "p", content: ["Puedes borrar o bloquear las cookies y los datos del sitio desde la configuración de tu navegador. Si más adelante se añade publicidad, se pedirá antes el consentimiento que corresponda."] },
        { type: "h2", text: "5. Contacto y cambios" },
        { type: "p", content: ["Si tienes dudas, escribe a ", MAIL, ". Consulta también la ", { label: "Política de Privacidad", href: "/privacidad" }, "."] },
      ],
    },
  },
};

const enLegal: LegalCopy = {
  updatedLabel: "Last updated",
  updatedDate: "December 13, 2026",
  pages: {
    privacy: {
      title: "Privacy Policy",
      blocks: [
        { type: "p", content: [`This policy explains what data is processed when you visit ${SITE_URL} or write to me.`] },
        { type: "h2", text: "1. Data controller" },
        { type: "p", content: [`${SITE_NAME} is the independent brand of ${FOUNDER_NAME}, an individual based in Peru; it is not an incorporated company. Address: San Juan de Miraflores, Lima, Peru. For any privacy question, write to `, MAIL, "."] },
        { type: "h2", text: "2. Tools that run in your browser" },
        { type: "p", content: ["The calculators and the standard document comparison are processed on your device. The exception is DocuCompare's AI analysis: it is optional and, only if you accept it, sends text fragments to Cloudflare Workers AI. Each tool published on its own subdomain has its own policy."] },
        { type: "h2", text: "3. Contact form and email" },
        {
          type: "ul",
          items: [
            { lead: "Data: ", content: ["your name or your business name, your email address and the content of your message."] },
            { lead: "Purpose: ", content: ["to reply and prepare a proposal. I do not send advertising or sell your data."] },
            { lead: "Delivery: ", content: ["the form uses Web3Forms (api.web3forms.com), which delivers the message to ", MAIL, " through an email provider."] },
            { lead: "Voluntary: ", content: ["you are not required to write, but without this data I cannot reply."] },
          ],
        },
        { type: "h2", text: "4. Hosting and measurement" },
        { type: "p", content: ["The site is served by Cloudflare, which processes technical data such as the IP address to deliver and protect the pages and to log network errors. Cloudflare Web Analytics measures visits and performance without cookies."] },
        { type: "h2", text: "5. What is stored in your browser" },
        {
          type: "ul",
          items: [
            { lead: "solv-locale: ", content: ["the language you chose. It stays until you clear the site data."] },
            { lead: "solv-intro-seen: ", content: ["avoids replaying the intro animation. It is deleted when you close the tab."] },
          ],
        },
        { type: "h2", text: "6. Processing outside Peru" },
        { type: "p", content: ["Cloudflare, Web3Forms and the email provider may process data in other countries."] },
        { type: "h2", text: "7. Retention" },
        { type: "p", content: ["I keep inquiries for up to 12 months after the last message, unless we start a job or a legal obligation requires keeping them longer."] },
        { type: "h2", text: "8. Your rights" },
        { type: "p", content: ["You may request information, access, rectification, erasure or objection regarding your data, and withdraw your consent, by writing to ", MAIL, ". I reply within the time limits set by Peruvian Law 29733 and its regulation. If you believe your request was not addressed, you may complain to the Peruvian National Authority for Personal Data Protection."] },
        { type: "h2", text: "9. Changes to this policy" },
        { type: "p", content: ["If the site changes, this policy is updated and so is the date above. See also the ", { label: "Terms of Use", href: "/terminos" }, " or return to the ", { label: "home page", href: "/" }, "."] },
      ],
    },
    terms: {
      title: "Terms of Use",
      blocks: [
        { type: "p", content: [`By using ${SITE_URL} and its tools you accept these terms. If you do not agree, do not use the site.`] },
        { type: "h2", text: "1. Service" },
        { type: "p", content: [`${SITE_NAME} is the independent brand of ${FOUNDER_NAME}. The site presents their services and offers:`] },
        {
          type: "ul",
          items: [
            { lead: "DocuCompare", content: [" (", COMPARINIZADOR_LINK, "): comparison of PDF, DOCX, TXT and MD documents."] },
            { lead: "Amazon FBA Profit & Fee Calculator (2026)", content: [" (", AMAZON_FBA_LINK, "): calculator for FBA fees, referral commissions and estimated profit for Amazon US sellers."] },
            { lead: "Automation ROI calculator and technical guides", content: [", published on this site."] },
            { lead: "AI security assessment", content: [", limited in scope and on request."] },
          ],
        },
        { type: "h2", text: "2. Permitted use" },
        {
          type: "ul",
          items: [
            { content: ["You must use the site lawfully and without infringing third-party rights."] },
            { content: ["You may not attempt to disrupt, overload or gain unauthorized access to the site's infrastructure."] },
          ],
        },
        { type: "h2", text: "3. Your files and data" },
        { type: "p", content: ["The tools process information on your device and do not keep your files on servers. The exception is DocuCompare's AI analysis, which is optional and sends text fragments only if you accept. You are responsible for the content you use and for having the rights to do so."] },
        { type: "h2", text: "4. Informational nature of calculations" },
        { type: "p", content: ["Fee, commission, profit and return calculations are informational estimates based on published fee tables and the data you enter. They are not financial, tax or business advice and do not replace Amazon's official reports. Verify the results before making decisions."] },
        { type: "h2", text: "5. Commissioned work" },
        { type: "p", content: ["Each job is agreed in writing before it starts: scope, timeline and price. Security assessments require authorization from the owner of the system."] },
        { type: "h2", text: "6. Intellectual property" },
        { type: "p", content: ["Code published under a license is governed by that license. The brand and texts of the site belong to their owner or are used with permission."] },
        { type: "h2", text: "7. Third-party links" },
        { type: "p", content: ["The site links to third-party sites. I do not control their content or policies. See the ", { label: "Privacy Policy", href: "/privacidad" }, " and the ", { label: "Cookie Policy", href: "/cookies" }, "."] },
        { type: "h2", text: "8. Disclaimer of warranties" },
        { type: "p", content: ["The site and tools are provided \"as is\", with no guarantee of uninterrupted availability or absence of errors."] },
        { type: "h2", text: "9. Limitation of liability" },
        { type: "p", content: [`To the extent permitted by law, ${SITE_NAME} will not be liable for indirect damages arising from the use of, or inability to use, the site and its tools.`] },
        { type: "h2", text: "10. Modifications" },
        { type: "p", content: ["These terms may change; continued use of the site implies acceptance."] },
        { type: "h2", text: "11. Contact" },
        { type: "p", content: ["For any question write to ", MAIL, " or return to the ", { label: "home page", href: "/" }, "."] },
      ],
    },
    cookies: {
      title: "Cookies and storage",
      blocks: [
        { type: "p", content: [`This policy explains what ${SITE_URL} stores in your browser.`] },
        { type: "h2", text: "1. Cookies" },
        { type: "p", content: ["Cookies are small files that a site stores on your device. This site uses no advertising or tracking cookies."] },
        { type: "h2", text: "2. Browser storage" },
        {
          type: "ul",
          items: [
            { lead: "solv-locale: ", content: ["remembers the language you chose, until you clear the site data."] },
            { lead: "solv-intro-seen: ", content: ["avoids replaying the intro animation, until you close the tab."] },
          ],
        },
        { type: "h2", text: "3. Measurement and security" },
        { type: "p", content: ["Cloudflare Web Analytics measures visits without cookies. As the hosting provider, Cloudflare may use strictly necessary cookies to protect the site."] },
        { type: "h2", text: "4. How to delete this data" },
        { type: "p", content: ["You can delete or block cookies and site data in your browser settings. If advertising is added later, the appropriate consent will be requested first."] },
        { type: "h2", text: "5. Contact and changes" },
        { type: "p", content: ["If you have questions, write to ", MAIL, ". See also the ", { label: "Privacy Policy", href: "/privacidad" }, "."] },
      ],
    },
  },
};

export const LEGAL_COPY: Record<Locale, LegalCopy> = { es: esLegal, en: enLegal };
