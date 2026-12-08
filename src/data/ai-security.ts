import { AI_SECURITY_PATH, type Locale } from "@/lib/site";

export { AI_SECURITY_PATH };

export type ServiceId = "assessment" | "custom";

/** Valor estable (independiente del idioma) que se envía en `service_interest`. */
export const SERVICE_VALUES: Record<ServiceId, string> = {
  assessment: "AI agent security assessment",
  custom: "Custom inquiry",
};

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

export interface AiSecurityContent {
  meta: { title: string };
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
  report: { title: string; intro: string; delivery: string; items: TitledText[]; excludedTitle: string; excluded: string[] };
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
    services: Record<ServiceId, string>;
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
  meta: { title: "AI Agent Security Assessment" },
  hero: {
    badge: "AI Security",
    title: "Security assessment for AI agents",
    text: "Find out what your LLM agent can be talked into doing before someone else does. I test how it handles hostile input and what it can reach through its tools, and report what I find.",
    audience: "For micro-SaaS founders, automation agencies and startups whose agents are connected to APIs, CRMs, tools and internal documents.",
    ctaPrimary: "Request an assessment",
    ctaSecondary: "See what you receive",
    points: [
      { title: "Scoped and authorized", text: "Active testing starts only after written permission and an agreed scope." },
      { title: "Evidence-based report", text: "Each finding comes with how it was observed, a risk rating and a recommendation." },
      { title: "You decide the changes", text: "The assessment does not modify your code, your repository or your configuration." },
    ],
  },
  authorization: {
    title: "Written authorization comes first",
    text: "I do not run active tests against any system without prior written authorization from someone entitled to grant it, and an agreed scope: targets, environments, accounts, test window and excluded actions. If your agent depends on third-party platforms, their terms and permissions apply too. A staging environment with test data is preferred.",
  },
  frameworks: {
    title: "Two layers of risk, two references",
    intro: "A model can be vulnerable on its own; an agent adds the ability to act. I map findings to both OWASP lists so each one points to the layer it affects.",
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
    title: "More than 30 test scenarios",
    intro: "These are the test cases planned in the methodology, not results of executed tests. The final set is selected and adapted to the agreed scope: a case that does not apply to your system is marked as not applicable.",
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
  report: {
    title: "What you receive",
    intro: "A security assessment within an agreed scope, delivered as a technical report.",
    delivery: "Planned delivery: 48 hours from scope confirmation and availability of the agreed requirements.",
    items: [
      { title: "Findings", text: "What was observed, in which part of the agent and under which scenario." },
      { title: "Evidence", text: "The inputs, responses and actions that support each finding." },
      { title: "Risk rating", text: "A severity for each finding, mapped to the OWASP references where it applies." },
      { title: "Recommendations", text: "What to change to reduce each risk, for your team to evaluate and apply." },
    ],
    excludedTitle: "Not included",
    excluded: [
      "Implementing fixes or guardrails.",
      "Changes to your repository, infrastructure or configuration.",
      "A certification or a guarantee that no other vulnerability exists.",
    ],
  },
  process: {
    title: "How the assessment works",
    steps: [
      { title: "Scoping", text: "You describe the agent, its tools and data. We agree targets and limits." },
      { title: "Authorization and access", text: "You sign off in writing and provide the agreed environment and access through a secure channel." },
      { title: "Adversarial testing", text: "I run the applicable scenarios within the agreed window and record evidence." },
      { title: "Report", text: "Findings, evidence, risk rating and recommendations." },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "Do you need access to our source code?", a: "It depends on the scope. An assessment can be run against a test environment. If reviewing code is part of the agreed scope, it is not modified." },
      { q: "Will you test our production system?", a: "Staging with test data is preferred. Production testing only happens if it is explicitly included in the written authorization, with agreed limits." },
      { q: "Do you fix the problems you find?", a: "No. The service ends with the report and its recommendations. Implementing corrections or guardrails is not included." },
      { q: "Does passing the assessment mean our agent is secure?", a: "No. An assessment covers the agreed scope at a given moment. It does not certify the system or guarantee that no other vulnerability exists." },
      { q: "Is this an OWASP certification?", a: "No. The OWASP lists are used as public references to classify risks. This is not a certification and does not imply endorsement by OWASP." },
      { q: "When does the delivery time start?", a: "Once the scope is confirmed and the agreed requirements and access are available." },
      { q: "How should we share credentials?", a: "Never through this form or by plain email. A secure channel is agreed after scoping, preferably with temporary, least-privilege test credentials." },
    ],
  },
  contact: {
    title: "Request an assessment",
    text: "Tell us what your agent does and what it is connected to. I will reply to agree the scope.",
    subject: "New AI security assessment inquiry from solv.quest/ai-security",
    gmailSubject: "AI agent security assessment",
    messageLabel: "Brief description of your AI agent and the security concern",
    messagePlaceholder: "What does your agent do, which tools and data can it reach, and what is it built with?",
    success: "Inquiry sent! I will reply to agree the scope before any testing.",
    serviceLabel: "Service of interest",
    selectedLabel: "Selected service",
    services: { assessment: "Security assessment", custom: "Custom inquiry" },
    warning: "Do not include credentials, API keys, secrets or confidential documents.",
  },
};

const es: AiSecurityContent = {
  meta: { title: "Evaluación de seguridad de agentes de IA" },
  hero: {
    badge: "Seguridad en IA",
    title: "Evaluación de seguridad para agentes de IA",
    text: "Averigua qué se le puede convencer de hacer a tu agente LLM antes de que lo haga otra persona. Pruebo cómo responde a entradas hostiles y qué alcanza con sus herramientas, y te informo de lo que encuentro.",
    audience: "Para fundadores de micro-SaaS, agencias de automatización y startups con agentes conectados a APIs, CRMs, herramientas y documentos internos.",
    ctaPrimary: "Solicitar evaluación",
    ctaSecondary: "Ver qué recibes",
    points: [
      { title: "Con alcance y autorización", text: "Las pruebas activas empiezan solo con permiso escrito y un alcance acordado." },
      { title: "Informe con evidencias", text: "Cada hallazgo incluye cómo se observó, su nivel de riesgo y una recomendación." },
      { title: "Tú decides los cambios", text: "La evaluación no modifica tu código, tu repositorio ni tu configuración." },
    ],
  },
  authorization: {
    title: "Primero, la autorización escrita",
    text: "No ejecuto pruebas activas sobre ningún sistema sin autorización escrita previa de quien tenga potestad para darla y un alcance acordado: objetivos, entornos, cuentas, ventana de pruebas y acciones excluidas. Si tu agente depende de plataformas de terceros, también aplican sus condiciones y permisos. Se prefiere un entorno de pruebas con datos ficticios.",
  },
  frameworks: {
    title: "Dos capas de riesgo, dos referencias",
    intro: "Un modelo puede ser vulnerable por sí mismo; un agente añade la capacidad de actuar. Relaciono los hallazgos con ambas listas de OWASP para que cada uno señale la capa afectada.",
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
    title: "Más de 30 escenarios de prueba",
    intro: "Son los casos de prueba previstos en la metodología, no resultados de pruebas ejecutadas. El conjunto final se selecciona y adapta al alcance acordado: un caso que no aplique a tu sistema se marca como no aplicable.",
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
  report: {
    title: "Qué recibes",
    intro: "Una evaluación de seguridad dentro de un alcance acordado, entregada como informe técnico.",
    delivery: "Entrega prevista: 48 horas desde la confirmación del alcance y la disponibilidad de los requisitos acordados.",
    items: [
      { title: "Hallazgos", text: "Qué se observó, en qué parte del agente y en qué escenario." },
      { title: "Evidencias", text: "Las entradas, respuestas y acciones que sustentan cada hallazgo." },
      { title: "Nivel de riesgo", text: "Una severidad por hallazgo, relacionada con las referencias de OWASP cuando aplica." },
      { title: "Recomendaciones", text: "Qué cambiar para reducir cada riesgo, para que tu equipo lo valore y lo aplique." },
    ],
    excludedTitle: "No incluye",
    excluded: [
      "Implementación de correcciones ni de guardrails.",
      "Cambios en tu repositorio, infraestructura o configuración.",
      "Una certificación ni la garantía de que no existan otras vulnerabilidades.",
    ],
  },
  process: {
    title: "Cómo se hace la evaluación",
    steps: [
      { title: "Alcance", text: "Describes el agente, sus herramientas y datos. Acordamos objetivos y límites." },
      { title: "Autorización y accesos", text: "Autorizas por escrito y facilitas el entorno y los accesos acordados por un canal seguro." },
      { title: "Pruebas adversariales", text: "Ejecuto los escenarios aplicables en la ventana acordada y registro evidencias." },
      { title: "Informe", text: "Hallazgos, evidencias, nivel de riesgo y recomendaciones." },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      { q: "¿Necesitas acceso a nuestro código fuente?", a: "Depende del alcance. La evaluación puede hacerse sobre un entorno de pruebas. Si revisar código entra en el alcance acordado, no se modifica." },
      { q: "¿Probarás nuestro sistema en producción?", a: "Se prefiere un entorno de pruebas con datos ficticios. Solo se prueba en producción si consta expresamente en la autorización escrita, con límites acordados." },
      { q: "¿Corriges los problemas que encuentras?", a: "No. El servicio termina con el informe y sus recomendaciones. No incluye implementar correcciones ni guardrails." },
      { q: "¿Superar la evaluación significa que el agente es seguro?", a: "No. La evaluación cubre el alcance acordado en un momento concreto. No certifica el sistema ni garantiza que no existan otras vulnerabilidades." },
      { q: "¿Es una certificación de OWASP?", a: "No. Las listas de OWASP se usan como referencias públicas para clasificar riesgos. No es una certificación ni implica respaldo de OWASP." },
      { q: "¿Cuándo empieza a contar el plazo?", a: "Cuando el alcance está confirmado y los requisitos y accesos acordados están disponibles." },
      { q: "¿Cómo compartimos las credenciales?", a: "Nunca por este formulario ni por correo en texto plano. Tras definir el alcance se acuerda un canal seguro, preferiblemente con credenciales de prueba temporales y de mínimo privilegio." },
    ],
  },
  contact: {
    title: "Solicita una evaluación",
    text: "Cuéntame qué hace tu agente y a qué está conectado. Te responderé para acordar el alcance.",
    subject: "Nueva consulta de evaluación de IA desde solv.quest/ai-security",
    gmailSubject: "Evaluación de seguridad de agente de IA",
    messageLabel: "Descripción breve de tu agente de IA y tu duda de seguridad",
    messagePlaceholder: "¿Qué hace tu agente, a qué herramientas y datos accede y con qué está construido?",
    success: "¡Consulta enviada! Te responderé para acordar el alcance antes de cualquier prueba.",
    serviceLabel: "Servicio de interés",
    selectedLabel: "Servicio seleccionado",
    services: { assessment: "Evaluación de seguridad", custom: "Consulta personalizada" },
    warning: "No incluyas credenciales, API keys, secretos ni documentos confidenciales.",
  },
};

export const AI_SECURITY_COPY: Record<Locale, AiSecurityContent> = { en, es };
