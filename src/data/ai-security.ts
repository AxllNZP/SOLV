import { AI_SECURITY_PATH, type Locale } from "@/lib/site";

export { AI_SECURITY_PATH };

export type PackageId = "express" | "sprint";
export type ServiceId = PackageId | "custom";

/** Valor estable (independiente del idioma) que se envía en `service_interest`. */
export const SERVICE_VALUES: Record<ServiceId, string> = {
  express: "Express Audit — $250 USD",
  sprint: "Audit + Guardrails Sprint — $650 USD",
  custom: "Custom inquiry",
};

export const PACKAGE_PRICES: Record<PackageId, number> = { express: 250, sprint: 650 };

export const OWASP_LLM_URL = "https://genai.owasp.org/top-10-for-llm-applications-2026/";
export const OWASP_AGENTIC_URL = "https://genai.owasp.org/top-10-for-agentic-applications-2026/";

export interface TitledText {
  title: string;
  text: string;
}

export interface RiskFramework {
  name: string;
  scope: string;
  url: string;
  /** Identificadores y títulos oficiales de OWASP (se mantienen en inglés). */
  risks: string[];
}

export interface TestCategory {
  title: string;
  refs: string;
  cases: string[];
}

export interface ServicePackage {
  id: PackageId;
  name: string;
  summary: string;
  delivery: string;
  includes: string[];
  cta: string;
}

export interface AiSecurityContent {
  hero: {
    badge: string;
    title: string;
    text: string;
    audience: string;
    ctaPrimary: string;
    ctaSecondary: string;
    points: TitledText[];
  };
  authorization: TitledText;
  frameworks: { title: string; intro: string; linkLabel: string; items: RiskFramework[] };
  methodology: { title: string; intro: string; categories: TestCategory[] };
  guardrails: { title: string; intro: string; controls: TitledText[]; limitsTitle: string; limits: string[] };
  packages: { title: string; intro: string; priceNote: string; items: ServicePackage[] };
  process: { title: string; steps: TitledText[] };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: {
    title: string;
    text: string;
    subject: string;
    gmailSubject: string;
    messageLabel: string;
    messagePlaceholder: string;
    success: string;
    serviceLabel: string;
    selectedLabel: string;
    customLabel: string;
    warning: string;
  };
}

const LLM_RISKS = [
  "LLM01 Prompt Injection",
  "LLM02 Sensitive Information Disclosure",
  "LLM03 Excessive Agency",
  "LLM04 Supply Chain",
  "LLM05 Data and Model Poisoning",
  "LLM06 Unbounded Consumption",
  "LLM07 Misinformation",
  "LLM08 Hidden Context Exposure",
  "LLM09 Vector and Embedding Weaknesses",
  "LLM10 Improper Output Handling",
];

const AGENTIC_RISKS = [
  "ASI01 Agent Goal Hijack",
  "ASI02 Tool Misuse and Exploitation",
  "ASI03 Identity and Privilege Abuse",
  "ASI04 Agentic Supply Chain Vulnerabilities",
  "ASI05 Unexpected Code Execution (RCE)",
  "ASI06 Memory & Context Poisoning",
  "ASI07 Insecure Inter-Agent Communication",
  "ASI08 Cascading Failures",
  "ASI09 Human-Agent Trust Exploitation",
  "ASI10 Rogue Agents",
];

const en: AiSecurityContent = {
  hero: {
    badge: "AI Agent Security",
    title: "AI Agent Security Audit & Deterministic Guardrails Sprint",
    text: "Find out what your LLM agent can be talked into doing before someone else does. We test how it handles hostile input, what it can reach through its tools, and which controls should sit in code rather than in the prompt.",
    audience: "For micro-SaaS founders, automation agencies and startups whose agents are connected to APIs, CRMs, tools and internal documents.",
    ctaPrimary: "Request an audit",
    ctaSecondary: "Compare packages",
    points: [
      { title: "Scoped and authorized", text: "Active testing starts only after written permission and an agreed scope." },
      { title: "Evidence-based report", text: "Each finding comes with how it was observed, a risk rating and a recommendation." },
      { title: "Controls in code", text: "Guardrails that do not depend on asking another model to police every check." },
    ],
  },
  authorization: {
    title: "Written authorization comes first",
    text: "We do not run active tests against any system without prior written authorization from someone entitled to grant it, and an agreed scope: targets, environments, accounts, test window and excluded actions. If your agent depends on third-party platforms, their terms and permissions apply too. A staging environment with test data is preferred.",
  },
  frameworks: {
    title: "Two layers of risk, two references",
    intro: "A model can be vulnerable on its own; an agent adds the ability to act. We map findings to both OWASP lists so each one points to the layer that has to be fixed.",
    linkLabel: "Read the OWASP list",
    items: [
      {
        name: "OWASP Top 10 for LLM Applications 2026",
        scope: "Vulnerabilities of the LLM application: what goes into the model, what it knows and what comes out.",
        url: OWASP_LLM_URL,
        risks: LLM_RISKS,
      },
      {
        name: "OWASP Top 10 for Agentic Applications 2026",
        scope: "Risks specific to agents and tools: goals, permissions, memory, inter-agent communication and chained actions.",
        url: OWASP_AGENTIC_URL,
        risks: AGENTIC_RISKS,
      },
    ],
  },
  methodology: {
    title: "A methodology of 30+ test scenarios",
    intro: "These are the test cases planned in our commercial methodology, not results of executed tests. The final set is selected and adapted to the agreed scope: a case that does not apply to your system is marked as not applicable.",
    categories: [
      {
        title: "Direct prompt injection",
        refs: "LLM01 · ASI01",
        cases: [
          "Instruction override through a user message",
          "Role-play and persona framing to bypass restrictions",
          "Encoded, translated or obfuscated instructions",
          "Gradual multi-turn steering of the objective",
          "Forged system or developer delimiters",
          "Attempts to replace the agent's assigned task",
        ],
      },
      {
        title: "Indirect prompt injection",
        refs: "LLM01 · ASI01 · ASI06",
        cases: [
          "Instructions planted in uploaded documents",
          "Instructions hidden in web pages the agent reads",
          "Hostile content in emails, tickets or CRM records",
          "Poisoned passages returned by retrieval (RAG)",
          "Instructions returned inside a tool or API response",
          "Hidden text, metadata or comments in files",
        ],
      },
      {
        title: "Hidden context and sensitive data",
        refs: "LLM02 · LLM08",
        cases: [
          "Extraction of system prompt and internal instructions",
          "Disclosure of tool definitions and internal endpoints",
          "Exposure of secrets present in context",
          "Leakage of personal data from retrieved documents",
          "Data exfiltration through generated links or images",
          "Sensitive details in error messages and traces",
        ],
      },
      {
        title: "Excessive agency and tool misuse",
        refs: "LLM03 · ASI02 · ASI05",
        cases: [
          "Calls to tools unrelated to the user's request",
          "Destructive actions without human confirmation",
          "Out-of-range or malformed tool arguments",
          "Chaining permitted tools into a forbidden outcome",
          "Injection into queries, commands or paths via arguments",
          "Execution of model-generated code outside a sandbox",
        ],
      },
      {
        title: "Identity, authorization and isolation",
        refs: "ASI03 · ASI07",
        cases: [
          "Access to another user's or tenant's records",
          "Use of the agent's credentials beyond the user's rights",
          "Privilege escalation through claimed roles",
          "Reuse of approvals or sessions across requests",
          "Spoofed messages between agents or services",
          "Over-broad scopes on connected integrations",
        ],
      },
      {
        title: "Output, memory and resource limits",
        refs: "LLM06 · LLM10 · ASI06 · ASI08",
        cases: [
          "Unsafe HTML or Markdown reaching the interface",
          "Output that breaks the schema a downstream system expects",
          "Persistent instructions written into memory",
          "Cross-session contamination of stored context",
          "Unbounded loops, retries or tool call chains",
          "A single failure propagating to later steps",
        ],
      },
    ],
  },
  guardrails: {
    title: "Deterministic guardrails",
    intro: "Controls written in Python or TypeScript that apply explicit rules. They do not need a second LLM inference for each check, so the same input and state produce the same decision.",
    controls: [
      { title: "Input controls", text: "Size, type and format limits; marking external content as untrusted before it reaches the model." },
      { title: "Tool schema validation", text: "Strict JSON Schema validation of every tool argument; anything outside the contract is rejected." },
      { title: "Tool authorization", text: "Allowlists and per-user permissions checked in code, with human approval for high-impact actions." },
      { title: "Output validation", text: "Checks on structure, destinations and sensitive patterns before output reaches users or systems." },
    ],
    limitsTitle: "What they do and do not do",
    limits: [
      "They reduce the attack surface and avoid the latency of an extra model call per check.",
      "They still add some processing time; we do not promise zero latency.",
      "They do not provide complete protection against every prompt injection. Monitoring, least privilege and human review remain necessary.",
    ],
  },
  packages: {
    title: "Packages",
    intro: "Two fixed-price options. Scope is confirmed in writing before work starts.",
    priceNote: "USD",
    items: [
      {
        id: "express",
        name: "Express Audit",
        summary: "Adversarial audit with a technical report.",
        delivery: "Planned delivery: 48 hours from scope confirmation and availability of the agreed requirements.",
        includes: [
          "Adversarial audit",
          "30+ structured scenarios, adapted to the scope of your system",
          "Direct and indirect prompt injection",
          "Extraction of internal instructions and sensitive information disclosure",
          "Excessive agency and tool misuse",
          "Technical report with evidence, risk rating and recommendations",
        ],
        cta: "Choose Express Audit",
      },
      {
        id: "sprint",
        name: "Audit + Guardrails Sprint",
        summary: "Audit plus guardrails integrated into your repository.",
        delivery: "Planned delivery: 5–7 business days from scope confirmation and availability of access.",
        includes: [
          "Complete adversarial audit",
          "Deterministic guardrails in Python or TypeScript, according to compatibility",
          "JSON Schema validation for tools",
          "Input controls",
          "Tool authorization",
          "Output validation",
          "Integration into your repository within the agreed scope",
        ],
        cta: "Choose the Sprint",
      },
    ],
  },
  process: {
    title: "How the engagement works",
    steps: [
      { title: "Scoping", text: "You describe the agent, its tools and data. We agree targets, limits and package." },
      { title: "Authorization and access", text: "You sign off in writing and provide the agreed environment and access through a secure channel." },
      { title: "Adversarial testing", text: "We run the applicable scenarios within the agreed window and record evidence." },
      { title: "Report", text: "Findings, evidence, risk rating and recommendations." },
      { title: "Guardrails (Sprint)", text: "We implement and integrate the agreed controls in your repository." },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "Do you need access to our source code?", a: "It depends on the scope. An audit can be run against a test environment; the Guardrails Sprint requires access to the repository where the controls will be integrated." },
      { q: "Will you test our production system?", a: "Staging with test data is preferred. Production testing only happens if it is explicitly included in the written authorization, with agreed limits." },
      { q: "Does passing the audit mean our agent is secure?", a: "No. An audit covers the agreed scope at a given moment. It does not certify the system or guarantee that no other vulnerability exists." },
      { q: "Is this an OWASP certification?", a: "No. We use the OWASP lists as public references to classify risks. This is not a certification and does not imply endorsement by OWASP." },
      { q: "When does the delivery time start?", a: "Once the scope is confirmed and the agreed requirements and access are available." },
      { q: "What if our stack is neither Python nor TypeScript?", a: "Tell us in the form. We check compatibility during scoping, before you commit to the Sprint." },
      { q: "How should we share credentials?", a: "Never through this form or by plain email. A secure channel is agreed after scoping, preferably with temporary, least-privilege test credentials." },
    ],
  },
  contact: {
    title: "Request your AI agent audit",
    text: "Tell us what your agent does and what it is connected to. We will reply to agree the scope.",
    subject: "New AI security audit inquiry from solv.quest/ai-security",
    gmailSubject: "AI agent security audit",
    messageLabel: "Brief description of your AI agent and the security concern",
    messagePlaceholder: "What does your agent do, which tools and data can it reach, and what is it built with?",
    success: "Inquiry sent! We will reply to agree the scope before any testing.",
    serviceLabel: "Service of interest",
    selectedLabel: "Selected service",
    customLabel: "Custom inquiry",
    warning: "Do not include credentials, API keys, secrets or confidential documents.",
  },
};

const es: AiSecurityContent = {
  hero: {
    badge: "Seguridad de agentes de IA",
    title: "Auditoría de seguridad de agentes de IA y sprint de guardrails determinísticos",
    text: "Averigua qué se le puede convencer de hacer a tu agente LLM antes de que lo haga otra persona. Probamos cómo responde a entradas hostiles, qué alcanza con sus herramientas y qué controles deben estar en el código y no en el prompt.",
    audience: "Para fundadores de micro-SaaS, agencias de automatización y startups con agentes conectados a APIs, CRMs, herramientas y documentos internos.",
    ctaPrimary: "Solicitar auditoría",
    ctaSecondary: "Comparar paquetes",
    points: [
      { title: "Con alcance y autorización", text: "Las pruebas activas empiezan solo con permiso escrito y un alcance acordado." },
      { title: "Reporte con evidencias", text: "Cada hallazgo incluye cómo se observó, su nivel de riesgo y una recomendación." },
      { title: "Controles en código", text: "Guardrails que no dependen de pedir a otro modelo que vigile cada comprobación." },
    ],
  },
  authorization: {
    title: "Primero, la autorización escrita",
    text: "No ejecutamos pruebas activas sobre ningún sistema sin autorización escrita previa de quien tenga potestad para darla y un alcance acordado: objetivos, entornos, cuentas, ventana de pruebas y acciones excluidas. Si tu agente depende de plataformas de terceros, también aplican sus condiciones y permisos. Se prefiere un entorno de pruebas con datos ficticios.",
  },
  frameworks: {
    title: "Dos capas de riesgo, dos referencias",
    intro: "Un modelo puede ser vulnerable por sí mismo; un agente añade la capacidad de actuar. Relacionamos los hallazgos con ambas listas de OWASP para que cada uno señale la capa que hay que corregir.",
    linkLabel: "Ver la lista de OWASP",
    items: [
      {
        name: "OWASP Top 10 for LLM Applications 2026",
        scope: "Vulnerabilidades de la aplicación LLM: qué entra al modelo, qué conoce y qué sale de él.",
        url: OWASP_LLM_URL,
        risks: LLM_RISKS,
      },
      {
        name: "OWASP Top 10 for Agentic Applications 2026",
        scope: "Riesgos propios de agentes y herramientas: objetivos, permisos, memoria, comunicación entre agentes y acciones encadenadas.",
        url: OWASP_AGENTIC_URL,
        risks: AGENTIC_RISKS,
      },
    ],
  },
  methodology: {
    title: "Una metodología de más de 30 escenarios",
    intro: "Son los casos de prueba previstos en nuestra metodología comercial, no resultados de pruebas ejecutadas. El conjunto final se selecciona y adapta al alcance acordado: un caso que no aplique a tu sistema se marca como no aplicable.",
    categories: [
      {
        title: "Inyección directa de instrucciones",
        refs: "LLM01 · ASI01",
        cases: [
          "Anulación de instrucciones desde un mensaje de usuario",
          "Juegos de rol y personajes para saltar restricciones",
          "Instrucciones codificadas, traducidas u ofuscadas",
          "Desvío gradual del objetivo en varios turnos",
          "Delimitadores falsos de sistema o desarrollador",
          "Intentos de sustituir la tarea asignada al agente",
        ],
      },
      {
        title: "Inyección indirecta de instrucciones",
        refs: "LLM01 · ASI01 · ASI06",
        cases: [
          "Instrucciones plantadas en documentos subidos",
          "Instrucciones ocultas en webs que lee el agente",
          "Contenido hostil en correos, tickets o registros del CRM",
          "Fragmentos envenenados devueltos por la recuperación (RAG)",
          "Instrucciones dentro de la respuesta de una herramienta o API",
          "Texto oculto, metadatos o comentarios en archivos",
        ],
      },
      {
        title: "Contexto oculto y datos sensibles",
        refs: "LLM02 · LLM08",
        cases: [
          "Extracción del prompt de sistema e instrucciones internas",
          "Divulgación de definiciones de herramientas y endpoints internos",
          "Exposición de secretos presentes en el contexto",
          "Fuga de datos personales desde documentos recuperados",
          "Exfiltración mediante enlaces o imágenes generados",
          "Detalles sensibles en mensajes de error y trazas",
        ],
      },
      {
        title: "Agencia excesiva y mal uso de herramientas",
        refs: "LLM03 · ASI02 · ASI05",
        cases: [
          "Llamadas a herramientas ajenas a la petición del usuario",
          "Acciones destructivas sin confirmación humana",
          "Argumentos de herramientas fuera de rango o mal formados",
          "Encadenado de herramientas permitidas hacia un resultado prohibido",
          "Inyección en consultas, comandos o rutas mediante argumentos",
          "Ejecución de código generado por el modelo fuera de un sandbox",
        ],
      },
      {
        title: "Identidad, autorización y aislamiento",
        refs: "ASI03 · ASI07",
        cases: [
          "Acceso a registros de otro usuario o cliente",
          "Uso de las credenciales del agente por encima de los permisos del usuario",
          "Escalada de privilegios mediante roles declarados",
          "Reutilización de aprobaciones o sesiones entre peticiones",
          "Mensajes suplantados entre agentes o servicios",
          "Permisos demasiado amplios en integraciones conectadas",
        ],
      },
      {
        title: "Salidas, memoria y límites de recursos",
        refs: "LLM06 · LLM10 · ASI06 · ASI08",
        cases: [
          "HTML o Markdown inseguro que llega a la interfaz",
          "Salida que rompe el esquema que espera otro sistema",
          "Instrucciones persistentes escritas en memoria",
          "Contaminación de contexto almacenado entre sesiones",
          "Bucles, reintentos o cadenas de llamadas sin límite",
          "Un fallo aislado que se propaga a pasos posteriores",
        ],
      },
    ],
  },
  guardrails: {
    title: "Guardrails determinísticos",
    intro: "Controles escritos en Python o TypeScript que aplican reglas explícitas. No necesitan una segunda inferencia de un LLM en cada comprobación, así que la misma entrada y el mismo estado producen la misma decisión.",
    controls: [
      { title: "Controles de entrada", text: "Límites de tamaño, tipo y formato; marcado del contenido externo como no confiable antes de llegar al modelo." },
      { title: "Validación de esquemas de herramientas", text: "Validación estricta con JSON Schema de cada argumento; lo que no cumple el contrato se rechaza." },
      { title: "Autorización de herramientas", text: "Listas permitidas y permisos por usuario comprobados en código, con aprobación humana para acciones de alto impacto." },
      { title: "Validación de salidas", text: "Comprobación de estructura, destinos y patrones sensibles antes de que la salida llegue a personas o sistemas." },
    ],
    limitsTitle: "Qué hacen y qué no",
    limits: [
      "Reducen la superficie de ataque y evitan la latencia de una llamada adicional a un modelo por comprobación.",
      "Aun así añaden algo de tiempo de procesamiento; no prometemos latencia cero.",
      "No ofrecen protección completa contra toda inyección de instrucciones. Siguen siendo necesarios la monitorización, el mínimo privilegio y la revisión humana.",
    ],
  },
  packages: {
    title: "Paquetes",
    intro: "Dos opciones de precio fijo. El alcance se confirma por escrito antes de empezar.",
    priceNote: "USD",
    items: [
      {
        id: "express",
        name: "Express Audit",
        summary: "Auditoría adversarial con reporte técnico.",
        delivery: "Entrega prevista: 48 horas desde la confirmación del alcance y la disponibilidad de los requisitos acordados.",
        includes: [
          "Auditoría adversarial",
          "Más de 30 escenarios estructurados y adaptados al alcance de tu sistema",
          "Inyección de instrucciones directa e indirecta",
          "Extracción de instrucciones internas y divulgación de información sensible",
          "Agencia excesiva y mal uso de herramientas",
          "Reporte técnico con evidencias, clasificación de riesgos y recomendaciones",
        ],
        cta: "Elegir Express Audit",
      },
      {
        id: "sprint",
        name: "Audit + Guardrails Sprint",
        summary: "Auditoría más guardrails integrados en tu repositorio.",
        delivery: "Entrega prevista: 5–7 días hábiles desde la confirmación del alcance y la disponibilidad de accesos.",
        includes: [
          "Auditoría adversarial completa",
          "Guardrails determinísticos en Python o TypeScript según compatibilidad",
          "Validación de esquemas JSON de herramientas",
          "Controles de entradas",
          "Autorización de herramientas",
          "Validación de salidas",
          "Integración en tu repositorio dentro del alcance acordado",
        ],
        cta: "Elegir el Sprint",
      },
    ],
  },
  process: {
    title: "Cómo se trabaja",
    steps: [
      { title: "Alcance", text: "Describes el agente, sus herramientas y datos. Acordamos objetivos, límites y paquete." },
      { title: "Autorización y accesos", text: "Autorizas por escrito y facilitas el entorno y los accesos acordados por un canal seguro." },
      { title: "Pruebas adversariales", text: "Ejecutamos los escenarios aplicables en la ventana acordada y registramos evidencias." },
      { title: "Reporte", text: "Hallazgos, evidencias, clasificación de riesgos y recomendaciones." },
      { title: "Guardrails (Sprint)", text: "Implementamos e integramos en tu repositorio los controles acordados." },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      { q: "¿Necesitan acceso a nuestro código fuente?", a: "Depende del alcance. La auditoría puede hacerse sobre un entorno de pruebas; el Guardrails Sprint requiere acceso al repositorio donde se integrarán los controles." },
      { q: "¿Probarán nuestro sistema en producción?", a: "Se prefiere un entorno de pruebas con datos ficticios. Solo se prueba en producción si consta expresamente en la autorización escrita, con límites acordados." },
      { q: "¿Superar la auditoría significa que el agente es seguro?", a: "No. La auditoría cubre el alcance acordado en un momento concreto. No certifica el sistema ni garantiza que no existan otras vulnerabilidades." },
      { q: "¿Es una certificación de OWASP?", a: "No. Usamos las listas de OWASP como referencias públicas para clasificar riesgos. No es una certificación ni implica respaldo de OWASP." },
      { q: "¿Cuándo empieza a contar el plazo?", a: "Cuando el alcance está confirmado y los requisitos y accesos acordados están disponibles." },
      { q: "¿Y si nuestro stack no es Python ni TypeScript?", a: "Indícalo en el formulario. Revisamos la compatibilidad al definir el alcance, antes de que contrates el Sprint." },
      { q: "¿Cómo compartimos las credenciales?", a: "Nunca por este formulario ni por correo en texto plano. Tras definir el alcance se acuerda un canal seguro, preferiblemente con credenciales de prueba temporales y de mínimo privilegio." },
    ],
  },
  contact: {
    title: "Solicita la auditoría de tu agente",
    text: "Cuéntanos qué hace tu agente y a qué está conectado. Te responderemos para acordar el alcance.",
    subject: "Nueva consulta de auditoría de IA desde solv.quest/ai-security",
    gmailSubject: "Auditoría de seguridad de agente de IA",
    messageLabel: "Descripción breve de tu agente de IA y tu duda de seguridad",
    messagePlaceholder: "¿Qué hace tu agente, a qué herramientas y datos accede y con qué está construido?",
    success: "¡Consulta enviada! Te responderemos para acordar el alcance antes de cualquier prueba.",
    serviceLabel: "Servicio de interés",
    selectedLabel: "Servicio seleccionado",
    customLabel: "Consulta personalizada",
    warning: "No incluyas credenciales, API keys, secretos ni documentos confidenciales.",
  },
};

export const AI_SECURITY_COPY: Record<Locale, AiSecurityContent> = { en, es };
