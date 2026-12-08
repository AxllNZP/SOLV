export const SITE_NAME: string = "SOLV";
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
export const FOUNDER_GMAIL_URL: string = "https://mail.google.com/mail/?view=cm&fs=1&to=axellzurita1003@gmail.com";
export const LAST_UPDATED: string = "17 de noviembre de 2026";

export type Locale = "es" | "en";

const esCopy = {
  intro: { skip: "Omitir" },
  meta: { homeTitle: "SOLV | Herramientas web gratuitas" },
  nav: {
    primary: "Navegación principal",
    tools: "Herramientas",
    guides: "Guías",
    about: "Quién soy",
    services: "Servicios",
    aiSecurity: "Seguridad en IA",
    contact: "Contacto",
    menu: "Abrir menú",
    close: "Cerrar menú",
    switchLabel: "Cambiar idioma",
  },
  hero: {
    title: "Herramientas gratuitas para tareas concretas.",
    text: "Compara documentos, calcula márgenes de Amazon FBA y estima el retorno de una automatización. Sin crear cuenta. Las construye y mantiene un desarrollador independiente.",
  },
  tools: {
    title: "Las herramientas",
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
      { what: "Alojamiento y anuncios", detail: "El sitio se sirve desde Cloudflare y carga Google AdSense, que puede usar cookies.", local: false },
    ],
    policy: "Leer la política de privacidad",
  },
  founder: {
    title: "Soy Axell Zurita. Construyo y mantengo estas herramientas.",
    name: FOUNDER_NAME,
    role: "Desarrollador independiente · Fundador de SOLV",
    bio: [
      "Estudio Ingeniería de Sistemas en la UTP y me centro en automatización de procesos, ciberseguridad y seguridad de la inteligencia artificial (AI Security).",
      "SOLV es mi taller: aquí publico herramientas pequeñas que resuelven una tarea concreta y explico qué hacen con tus datos.",
    ],
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Correo",
    emailSubject: "Contacto desde SOLV",
  },
  solutions: {
    title: "También hago trabajo a medida",
    intro: "Si una herramienta gratuita no basta y tienes un proceso propio que resolver, puedo ayudarte.",
    items: [
      { title: "Automatización de procesos", text: "Pipelines de documentos, extracción de datos, scripts e integraciones entre las herramientas que ya usas." },
      { title: "Web y micro-SaaS", text: "Aplicaciones web ligeras y plataformas internas para un problema concreto." },
      { title: "Seguridad y privacidad por diseño", text: "Procesamiento en el cliente cuando es viable, cabeceras CSP y defensa en profundidad." },
    ],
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
      a: "Depende del alcance. Un script o integración puntual puede estar listo en pocos días; una plataforma interna o micro-SaaS suele requerir entre 3 y 8 semanas. Tras el diagnóstico inicial te doy un plazo concreto y entregas parciales.",
    },
    {
      q: "¿Mis datos se envían a algún servidor?",
      a: "Depende de la función. La comparación estándar de documentos y las calculadoras se ejecutan en tu navegador. El análisis con IA de El Comparinizador (opcional y con consentimiento) y el formulario de contacto sí envían datos, y el sitio carga anuncios de Google AdSense.",
    },
    {
      q: "¿Por qué las herramientas son gratuitas?",
      a: "Son aplicaciones estáticas de muy bajo coste de alojamiento. La publicidad ayuda a sostenerlas y no necesitas cuenta ni tarjeta.",
    },
    {
      q: "¿Qué tan precisos son los cálculos de FBA y la comparación de documentos?",
      a: "La calculadora FBA usa las tarifas publicadas por Amazon para 2026; es una estimación y no sustituye tu informe oficial. El Comparinizador compara solo texto (no imágenes ni formato). El OCR de páginas escaneadas se ejecuta en el navegador y puede equivocarse, así que verifica cifras, fechas y nombres.",
    },
  ],
  contact: {
    title: "Escríbeme",
    text: "Cuéntame qué proceso te quita tiempo, o qué falla en una de las herramientas.",
    gmail: "Abrir en Gmail Web",
    gmailSubject: "Diagnostico SOLV",
    copy: "Copiar correo",
    copied: "Copiado",
    form: {
      name: "Nombre / Empresa",
      namePlaceholder: "Tu nombre o el de tu empresa",
      email: "Correo electrónico",
      emailPlaceholder: "tu@correo.com",
      message: "Tu consulta o proyecto",
      messagePlaceholder: "¿Qué proceso te quita tiempo o qué quieres construir?",
      submit: "Enviar mensaje",
      sending: "Enviando…",
      success: "Mensaje enviado. Te responderé pronto.",
      error: "No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo, o escribe al correo.",
      subject: "Nuevo diagnóstico desde solv.quest",
      legalBefore: "Al enviar este formulario aceptas la ",
      legalLink: "Política de Privacidad",
      legalAfter: ". Uso tus datos únicamente para responder tu consulta.",
    },
  },
  footer: {
    description: "Taller técnico independiente: herramientas web gratuitas e ingeniería a medida.",
    rights: "Todos los derechos reservados.",
    toolsTitle: "Herramientas",
    siteTitle: "Sitio",
    servicesTitle: "Servicios",
    customWork: "Trabajo a medida",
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
    meta: { homeTitle: "SOLV | Free Web Tools" },
    nav: {
      primary: "Main navigation",
      tools: "Tools",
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
      title: "Free tools for specific jobs.",
      text: "Compare documents, work out Amazon FBA margins and estimate what an automation pays back. No account needed. Built and maintained by an independent developer.",
    },
    tools: {
      title: "The tools",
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
        { what: "Hosting and ads", detail: "The site is served by Cloudflare and loads Google AdSense, which may use cookies.", local: false },
      ],
      policy: "Read the privacy policy",
    },
    founder: {
      title: "I'm Axell Zurita. I build and maintain these tools.",
      name: FOUNDER_NAME,
      role: "Independent developer · Founder of SOLV",
      bio: [
        "I study Systems Engineering at UTP and focus on process automation, cybersecurity and AI Security.",
        "SOLV is my workshop: I publish small tools that solve one specific task and explain what they do with your data.",
      ],
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      emailSubject: "Contact from SOLV",
    },
    solutions: {
      title: "I also take on custom work",
      intro: "If a free tool is not enough and you have a process of your own to fix, I can help.",
      items: [
        { title: "Process automation", text: "Document pipelines, data extraction, scripts and integrations between the tools you already use." },
        { title: "Web apps and micro-SaaS", text: "Lean web applications and internal platforms for one concrete problem." },
        { title: "Security and privacy by design", text: "Client-side processing where it is viable, CSP headers and defense in depth." },
      ],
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
        a: "It depends on scope. A one-off script or integration can be ready in a few days; an internal platform or micro-SaaS usually takes 3 to 8 weeks. After the initial diagnosis I give you a concrete timeline and partial deliveries.",
      },
      {
        q: "Is my data sent to any server?",
        a: "It depends on the feature. Standard document comparison and the calculators run in your browser. DocuCompare's AI analysis (optional, with consent) and the contact form do send data, and the site loads Google AdSense ads.",
      },
      {
        q: "Why are the tools free?",
        a: "They are static apps that cost very little to host. Advertising helps support them, and you need no account or card.",
      },
      {
        q: "How accurate are the FBA calculations and document comparisons?",
        a: "The FBA calculator uses Amazon's published 2026 rates; it is an estimate and does not replace your official report. DocuCompare compares text only (not images or formatting). OCR for scanned pages runs in the browser and can make mistakes, so check figures, dates and names.",
      },
    ],
    contact: {
      title: "Get in touch",
      text: "Tell me which process is eating your time, or what is broken in one of the tools.",
      gmail: "Open in Gmail Web",
      gmailSubject: "SOLV diagnosis",
      copy: "Copy email",
      copied: "Copied",
      form: {
        name: "Name / Company",
        namePlaceholder: "Your name or your company's",
        email: "Email address",
        emailPlaceholder: "you@email.com",
        message: "Your question or project",
        messagePlaceholder: "Which process is eating your time, or what do you want to build?",
        submit: "Send message",
        sending: "Sending…",
        success: "Message sent. I will reply soon.",
        error: "The message could not be sent. Check your connection and try again, or send an email.",
        subject: "New diagnosis request from solv.quest",
        legalBefore: "By submitting this form, you agree to the ",
        legalLink: "Privacy Policy",
        legalAfter: ". I use your details solely to respond to your inquiry.",
      },
    },
    footer: {
      description: "An independent technical workshop: free web tools and custom engineering.",
      rights: "All rights reserved.",
      toolsTitle: "Tools",
      siteTitle: "Site",
      servicesTitle: "Services",
      customWork: "Custom work",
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
const ADS_SETTINGS: LegalSegment = { label: "https://adssettings.google.com", href: "https://adssettings.google.com" };
const COMPARINIZADOR_LINK: LegalSegment = { label: COMPARINIZADOR_URL, href: COMPARINIZADOR_URL };
const AMAZON_FBA_LINK: LegalSegment = { label: AMAZON_FBA_URL, href: AMAZON_FBA_URL };

const esLegal: LegalCopy = {
  updatedLabel: "Última actualización",
  updatedDate: "17 de noviembre de 2026",
  pages: {
    privacy: {
      title: "Política de Privacidad",
      blocks: [
        { type: "p", content: [`En ${SITE_NAME} (${SITE_URL}) respetamos tu privacidad. Esta política explica qué información se trata cuando visitas nuestro sitio y utilizas nuestras herramientas web.`] },
        { type: "h2", text: "1. Responsable" },
        { type: "p", content: [`${SITE_NAME} es un estudio digital. Para cualquier consulta sobre privacidad puedes escribirnos a `, MAIL, "."] },
        { type: "h2", text: "2. Herramientas que se ejecutan en tu navegador" },
        { type: "p", content: [`Nuestras herramientas web funcionan del lado del cliente: los archivos y datos que utilizas se procesan en tu propio dispositivo. ${SITE_NAME} no sube, almacena ni conserva en servidores los archivos que cargas en ellas.`] },
        { type: "h2", text: "3. Información que recopilamos" },
        {
          type: "ul",
          items: [
            { content: ["Datos que nos envías voluntariamente por correo electrónico (por ejemplo, tu dirección y el contenido de tu mensaje)."] },
            { content: ["Datos técnicos básicos de navegación (tipo de navegador, dispositivo, páginas visitadas) que pueden generarse a través de la infraestructura de alojamiento y de servicios de terceros."] },
            { content: ["Identificadores de cookies y datos similares utilizados por Google AdSense (ver apartado 5)."] },
          ],
        },
        { type: "h2", text: "4. Formulario de contacto" },
        { type: "p", content: ["El formulario de contacto de este sitio se rige por lo siguiente:"] },
        {
          type: "ul",
          items: [
            { lead: "Datos recopilados: ", content: ["nombre o empresa, correo electrónico y la descripción de tu consulta o proyecto."] },
            { lead: "Finalidad: ", content: ["usamos estos datos exclusivamente para evaluar y responder solicitudes de diagnóstico o proyectos. No enviamos comunicaciones comerciales no solicitadas ni cedemos o vendemos tus datos a terceros."] },
            { lead: "Procesador técnico: ", content: ["el mensaje se transmite de forma segura mediante Web3Forms (api.web3forms.com) para su entrega en ", MAIL, "."] },
            { lead: "Conservación y derechos: ", content: ["conservamos los datos únicamente durante el tiempo necesario para gestionar tu consulta. Puedes ejercer tus derechos de acceso, rectificación o supresión escribiendo a ", MAIL, "."] },
          ],
        },
        { type: "h2", text: "5. Publicidad de Google AdSense" },
        { type: "p", content: ["Este sitio utiliza Google AdSense para mostrar anuncios. Google, como proveedor externo, utiliza cookies para mostrar anuncios basados en tus visitas a este y otros sitios web. El uso de la cookie de publicidad de Google permite que Google y sus socios muestren anuncios en función de tu navegación."] },
        { type: "p", content: ["Puedes inhabilitar la publicidad personalizada en ", ADS_SETTINGS, ". Consulta también la política de Google sobre cómo utiliza los datos de sitios que usan sus servicios y nuestra ", { label: "Política de Cookies", href: "/cookies" }, "."] },
        { type: "h2", text: "6. Finalidad y uso" },
        { type: "p", content: ["Usamos la información para responder tus consultas, mantener y mejorar el sitio, garantizar su seguridad y mostrar publicidad que financia el servicio. No vendemos tus datos personales."] },
        { type: "h2", text: "7. Conservación" },
        { type: "p", content: ["Conservamos los mensajes que nos envías únicamente durante el tiempo necesario para atender tu solicitud, salvo que una obligación legal exija conservarlos más tiempo."] },
        { type: "h2", text: "8. Tus derechos" },
        { type: "p", content: ["Puedes solicitar el acceso, rectificación, supresión u oposición al tratamiento de tus datos, así como retirar tu consentimiento, escribiendo a ", MAIL, "."] },
        { type: "h2", text: "9. Menores" },
        { type: "p", content: ["Este sitio no está dirigido a menores de 13 años y no recopilamos datos de ellos de forma deliberada."] },
        { type: "h2", text: "10. Cambios en esta política" },
        { type: "p", content: ["Podemos actualizar esta política; la fecha de última actualización aparece al inicio de la página. Consulta también nuestros ", { label: "Términos de Uso", href: "/terminos" }, " o vuelve al ", { label: "inicio", href: "/" }, "."] },
      ],
    },
    terms: {
      title: "Términos de Uso",
      blocks: [
        { type: "p", content: [`Al acceder y utilizar ${SITE_URL} y sus herramientas aceptas estos términos. Si no estás de acuerdo, te pedimos que no uses el sitio.`] },
        { type: "h2", text: "1. Servicio" },
        { type: "p", content: [`${SITE_NAME} es un estudio digital que ofrece información sobre sus servicios y herramientas web que se ejecutan en el navegador del usuario:`] },
        {
          type: "ul",
          items: [
            { lead: "El Comparinizador", content: [" (", COMPARINIZADOR_LINK, "): comparación de documentos PDF, DOCX, TXT y MD."] },
            { lead: "Amazon FBA Profit & Fee Calculator (2026)", content: [" (", AMAZON_FBA_LINK, "): calculadora de tarifas FBA, comisiones y beneficio estimado para vendedores de Amazon US."] },
          ],
        },
        { type: "h2", text: "2. Uso permitido" },
        {
          type: "ul",
          items: [
            { content: ["Debes usar el sitio de forma lícita y sin vulnerar derechos de terceros."] },
            { content: ["No está permitido intentar interrumpir, sobrecargar o acceder sin autorización a la infraestructura del sitio."] },
            { content: ["No puedes usar medios automatizados para generar tráfico publicitario artificial ni hacer clic en anuncios de forma fraudulenta."] },
          ],
        },
        { type: "h2", text: "3. Tus archivos y datos" },
        { type: "p", content: ["Las herramientas procesan la información en tu dispositivo (del lado del cliente), por lo que tus datos permanecen en él, y no almacenamos tus archivos en nuestros servidores. Eres responsable del contenido que utilizas y de contar con los derechos para ello."] },
        { type: "h2", text: "4. Carácter informativo de los cálculos" },
        { type: "p", content: ["Los cálculos de tarifas FBA, comisiones y beneficio de Amazon FBA Profit & Fee Calculator (2026) son estimaciones meramente informativas basadas en las tarifas publicadas y en los datos que introduces. No constituyen asesoramiento financiero, fiscal ni comercial y no sustituyen los informes oficiales de Amazon. Las tarifas reales pueden variar; verifica siempre los resultados antes de tomar decisiones basadas en ellos."] },
        { type: "h2", text: "5. Propiedad intelectual" },
        { type: "p", content: [`El diseño, textos, marca y código del sitio pertenecen a ${SITE_NAME} o se usan con la debida autorización. No puedes reproducirlos ni distribuirlos sin permiso previo.`] },
        { type: "h2", text: "6. Publicidad y enlaces de terceros" },
        { type: "p", content: ["El sitio puede mostrar anuncios de Google AdSense y enlazar a sitios de terceros. No controlamos ni somos responsables de su contenido ni de sus políticas. Consulta nuestra ", { label: "Política de Privacidad", href: "/privacidad" }, " y nuestra ", { label: "Política de Cookies", href: "/cookies" }, "."] },
        { type: "h2", text: "7. Exclusión de garantías" },
        { type: "p", content: ["El sitio y las herramientas se ofrecen «tal cual», sin garantía de disponibilidad ininterrumpida o ausencia de errores. Procura verificar los resultados antes de tomar decisiones basadas en ellos."] },
        { type: "h2", text: "8. Limitación de responsabilidad" },
        { type: "p", content: [`En la medida permitida por la ley, ${SITE_NAME} no será responsable de daños indirectos derivados del uso o la imposibilidad de uso del sitio y sus herramientas.`] },
        { type: "h2", text: "9. Modificaciones" },
        { type: "p", content: ["Podemos modificar estos términos en cualquier momento; el uso continuado del sitio implica su aceptación."] },
        { type: "h2", text: "10. Contacto" },
        { type: "p", content: ["Para cualquier consulta escríbenos a ", MAIL, " o vuelve al ", { label: "inicio", href: "/" }, "."] },
      ],
    },
    cookies: {
      title: "Política de Cookies",
      blocks: [
        { type: "p", content: [`Esta política explica qué son las cookies y cómo las utiliza ${SITE_NAME} en ${SITE_URL}.`] },
        { type: "h2", text: "1. ¿Qué son las cookies?" },
        { type: "p", content: ["Son pequeños archivos de texto que un sitio web guarda en tu dispositivo para recordar información sobre tu visita."] },
        { type: "h2", text: "2. Cookies que pueden utilizarse" },
        {
          type: "ul",
          items: [
            { lead: "Técnicas:", content: [" necesarias para el funcionamiento básico del sitio."] },
            { lead: "Publicitarias de terceros (Google AdSense):", content: [" Google y sus socios publicitarios pueden colocar cookies para mostrar anuncios basados en tus visitas a este y otros sitios, medir su rendimiento y evitar fraudes."] },
          ],
        },
        { type: "h2", text: "3. Google AdSense" },
        { type: "p", content: ["Google utiliza la cookie de publicidad para mostrar anuncios personalizados. Puedes inhabilitar la publicidad personalizada en ", ADS_SETTINGS, "."] },
        { type: "h2", text: "4. Cómo gestionar o eliminar cookies" },
        { type: "p", content: ["Puedes bloquear o eliminar las cookies desde la configuración de tu navegador. Ten en cuenta que, al desactivarlas, algunas funciones del sitio podrían verse afectadas."] },
        { type: "h2", text: "5. Cambios en esta política" },
        { type: "p", content: ["Podemos actualizar esta política; la fecha de última actualización aparece al inicio de la página. Consulta también nuestra ", { label: "Política de Privacidad", href: "/privacidad" }, "."] },
        { type: "h2", text: "6. Contacto" },
        { type: "p", content: ["Si tienes dudas, escríbenos a ", MAIL, "."] },
      ],
    },
  },
};

const enLegal: LegalCopy = {
  updatedLabel: "Last updated",
  updatedDate: "November 17, 2026",
  pages: {
    privacy: {
      title: "Privacy Policy",
      blocks: [
        { type: "p", content: [`At ${SITE_NAME} (${SITE_URL}) we respect your privacy. This policy explains what information is processed when you visit our site and use our web tools.`] },
        { type: "h2", text: "1. Data Controller" },
        { type: "p", content: [`${SITE_NAME} is a digital studio. For any privacy question you can write to us at `, MAIL, "."] },
        { type: "h2", text: "2. Tools that run in your browser" },
        { type: "p", content: [`Our web tools work on the client side: the files and data you use are processed on your own device. ${SITE_NAME} does not upload, store or retain on servers the files you load into them.`] },
        { type: "h2", text: "3. Information we collect" },
        {
          type: "ul",
          items: [
            { content: ["Data you voluntarily send us by email (for example, your address and the content of your message)."] },
            { content: ["Basic technical browsing data (browser type, device, pages visited) that may be generated through the hosting infrastructure and third-party services."] },
            { content: ["Cookie identifiers and similar data used by Google AdSense (see section 5)."] },
          ],
        },
        { type: "h2", text: "4. Contact Form" },
        { type: "p", content: ["The contact form on this site is governed by the following:"] },
        {
          type: "ul",
          items: [
            { lead: "Data collected: ", content: ["name or company, email address and the description of your inquiry or project."] },
            { lead: "Purpose: ", content: ["we use this data exclusively to assess and respond to diagnosis or project requests. We do not send unsolicited commercial communications, nor do we transfer or sell your data to third parties."] },
            { lead: "Technical processor: ", content: ["the message is securely transmitted through Web3Forms (api.web3forms.com) for delivery to ", MAIL, "."] },
            { lead: "Retention and rights: ", content: ["we keep the data only as long as necessary to handle your inquiry. You may exercise your rights of access, rectification or erasure by writing to ", MAIL, "."] },
          ],
        },
        { type: "h2", text: "5. Google AdSense advertising" },
        { type: "p", content: ["This site uses Google AdSense to display ads. Google, as a third-party vendor, uses cookies to serve ads based on your visits to this and other websites. The use of Google's advertising cookie enables Google and its partners to serve ads based on your browsing."] },
        { type: "p", content: ["You can opt out of personalized advertising at ", ADS_SETTINGS, ". Please also see Google's policy on how it uses data from sites that use its services and our ", { label: "Cookie Policy", href: "/cookies" }, "."] },
        { type: "h2", text: "6. Purpose and use" },
        { type: "p", content: ["We use the information to answer your inquiries, maintain and improve the site, keep it secure and display advertising that funds the service. We do not sell your personal data."] },
        { type: "h2", text: "7. Retention" },
        { type: "p", content: ["We keep the messages you send us only as long as necessary to handle your request, unless a legal obligation requires keeping them longer."] },
        { type: "h2", text: "8. Your rights" },
        { type: "p", content: ["You may request access, rectification, erasure or objection to the processing of your data, and withdraw your consent, by writing to ", MAIL, "."] },
        { type: "h2", text: "9. Minors" },
        { type: "p", content: ["This site is not directed to children under 13 and we do not knowingly collect data from them."] },
        { type: "h2", text: "10. Changes to this policy" },
        { type: "p", content: ["We may update this policy; the last-updated date appears at the top of the page. Please also see our ", { label: "Terms of Use", href: "/terminos" }, " or return to the ", { label: "home page", href: "/" }, "."] },
      ],
    },
    terms: {
      title: "Terms of Use",
      blocks: [
        { type: "p", content: [`By accessing and using ${SITE_URL} and its tools you accept these terms. If you do not agree, please do not use the site.`] },
        { type: "h2", text: "1. Service" },
        { type: "p", content: [`${SITE_NAME} is a digital studio that provides information about its services and web tools that run in the user's browser:`] },
        {
          type: "ul",
          items: [
            { lead: "DocuCompare", content: [" (", COMPARINIZADOR_LINK, "): comparison of PDF, DOCX, TXT and MD documents."] },
            { lead: "Amazon FBA Profit & Fee Calculator (2026)", content: [" (", AMAZON_FBA_LINK, "): calculator for FBA fees, referral commissions and estimated profit for Amazon US sellers."] },
          ],
        },
        { type: "h2", text: "2. Permitted use" },
        {
          type: "ul",
          items: [
            { content: ["You must use the site lawfully and without infringing third-party rights."] },
            { content: ["You may not attempt to disrupt, overload or gain unauthorized access to the site's infrastructure."] },
            { content: ["You may not use automated means to generate artificial advertising traffic or click on ads fraudulently."] },
          ],
        },
        { type: "h2", text: "3. Your files and data" },
        { type: "p", content: ["The tools process information on your device (client side), so your data stays on it, and we do not store your files on our servers. You are responsible for the content you use and for having the rights to do so."] },
        { type: "h2", text: "4. Informational nature of calculations" },
        { type: "p", content: ["The FBA fee, commission and profit calculations of Amazon FBA Profit & Fee Calculator (2026) are informational estimates only, based on published fee tables and the data you enter. They do not constitute financial, tax or business advice and do not replace Amazon's official reports. Actual fees may vary; always verify results before making decisions based on them."] },
        { type: "h2", text: "5. Intellectual property" },
        { type: "p", content: [`The design, text, brand and code of the site belong to ${SITE_NAME} or are used with proper authorization. You may not reproduce or distribute them without prior permission.`] },
        { type: "h2", text: "6. Advertising and third-party links" },
        { type: "p", content: ["The site may display Google AdSense ads and link to third-party sites. We do not control and are not responsible for their content or policies. See our ", { label: "Privacy Policy", href: "/privacidad" }, " and our ", { label: "Cookie Policy", href: "/cookies" }, "."] },
        { type: "h2", text: "7. Disclaimer of warranties" },
        { type: "p", content: ["The site and tools are provided \"as is\", with no guarantee of uninterrupted availability or absence of errors. Please verify results before making decisions based on them."] },
        { type: "h2", text: "8. Limitation of liability" },
        { type: "p", content: [`To the extent permitted by law, ${SITE_NAME} will not be liable for indirect damages arising from the use of, or inability to use, the site and its tools.`] },
        { type: "h2", text: "9. Modifications" },
        { type: "p", content: ["We may modify these terms at any time; continued use of the site implies acceptance."] },
        { type: "h2", text: "10. Contact" },
        { type: "p", content: ["For any question write to us at ", MAIL, " or return to the ", { label: "home page", href: "/" }, "."] },
      ],
    },
    cookies: {
      title: "Cookie Policy",
      blocks: [
        { type: "p", content: [`This policy explains what cookies are and how ${SITE_NAME} uses them on ${SITE_URL}.`] },
        { type: "h2", text: "1. What are cookies?" },
        { type: "p", content: ["They are small text files that a website stores on your device to remember information about your visit."] },
        { type: "h2", text: "2. Cookies that may be used" },
        {
          type: "ul",
          items: [
            { lead: "Technical:", content: [" necessary for the basic operation of the site."] },
            { lead: "Third-party advertising (Google AdSense):", content: [" Google and its advertising partners may place cookies to serve ads based on your visits to this and other sites, measure their performance and prevent fraud."] },
          ],
        },
        { type: "h2", text: "3. Google AdSense" },
        { type: "p", content: ["Google uses the advertising cookie to serve personalized ads. You can opt out of personalized advertising at ", ADS_SETTINGS, "."] },
        { type: "h2", text: "4. How to manage or delete cookies" },
        { type: "p", content: ["You can block or delete cookies from your browser settings. Note that disabling them may affect some features of the site."] },
        { type: "h2", text: "5. Changes to this policy" },
        { type: "p", content: ["We may update this policy; the last-updated date appears at the top of the page. Please also see our ", { label: "Privacy Policy", href: "/privacidad" }, "."] },
        { type: "h2", text: "6. Contact" },
        { type: "p", content: ["If you have questions, write to us at ", MAIL, "."] },
      ],
    },
  },
};

export const LEGAL_COPY: Record<Locale, LegalCopy> = { es: esLegal, en: enLegal };
