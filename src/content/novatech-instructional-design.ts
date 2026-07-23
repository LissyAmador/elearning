/**
 * Contenido de Diseño Instruccional para Modo Demostración.
 * Fuente: Documento Maestro NovaTech + Documento de Diseño Instruccional (IDD).
 * Capa exclusiva de entrevista; no altera el recorrido del alumno.
 */

export const projectSummary = {
  project: "Bienvenido a NovaTech",
  type: "Onboarding Corporativo",
  duration: "60 minutos",
  modality: "eLearning autogestionado",
  narrative: "Primer día laboral",
  guide: "Sofía",
} as const;

export const generalCompetency =
  "Integrarse de manera efectiva a NovaTech aplicando la cultura organizacional, la ética, la seguridad ocupacional y las buenas prácticas digitales para resolver situaciones propias de su incorporación.";

export const specificCompetencies = [
  "Comprender la identidad.",
  "Aplicar los valores.",
  "Actuar con ética.",
  "Identificar riesgos.",
  "Proteger la información.",
  "Resolver situaciones reales.",
] as const;

export const courseMap = [
  {
    number: "M1",
    title: "Tu primer día comienza",
    competency: "Comprender el proceso de incorporación.",
    duration: "5 min",
    evaluation: "Escenario contextual",
    strategies: [
      "Storytelling",
      "Video",
      "Aprendizaje Basado en Escenarios",
      "Microlearning",
    ],
  },
  {
    number: "M2",
    title: "Conoce NovaTech",
    competency: "Comprender identidad y estructura.",
    duration: "10 min",
    evaluation: "Actividad de emparejamiento",
    strategies: [
      "Timeline",
      "Flashcards",
      "Matching",
      "Aprendizaje activo",
    ],
  },
  {
    number: "M3",
    title: "Nuestra cultura",
    competency: "Aplicar valores.",
    duration: "10 min",
    evaluation: "Escenario",
    strategies: ["Casos", "Reflexión", "Storytelling"],
  },
  {
    number: "M4",
    title: "Ética",
    competency: "Tomar decisiones responsables.",
    duration: "10 min",
    evaluation: "Caso interactivo",
    strategies: ["Escenarios", "Clasificación"],
  },
  {
    number: "M5",
    title: "Seguridad",
    competency: "Identificar riesgos.",
    duration: "10 min",
    evaluation: "Identificación de riesgos",
    strategies: ["Hotspots", "Exploración"],
  },
  {
    number: "M6",
    title: "Ciberseguridad",
    competency: "Aplicar buenas prácticas.",
    duration: "10 min",
    evaluation: "Phishing",
    strategies: ["Drag & Drop", "Clasificación", "Simulación"],
  },
  {
    number: "M7",
    title: "Reto Final",
    competency: "Integrar todos los conocimientos.",
    duration: "5 min",
    evaluation: "Auténtica",
    strategies: ["Simulación"],
  },
] as const;

export const methodologies = [
  {
    title: "Modelo ADDIE",
    what: "Marco de gestión del diseño instruccional: Análisis, Diseño, Desarrollo, Implementación y Evaluación.",
    applied:
      "Estructuró el proyecto desde el análisis de necesidades de onboarding hasta el prototipo evaluable en entrevista.",
  },
  {
    title: "Andragogía (Knowles)",
    what: "Enfoque de aprendizaje adulto basado en experiencia, relevancia y autonomía.",
    applied:
      "El participante decide, reflexiona y aplica en contextos laborales reales desde el primer minuto.",
  },
  {
    title: "Storytelling",
    what: "Narrativa continua que da sentido emocional y contextual al contenido.",
    applied:
      "El primer día en NovaTech y Sofía como guía sostienen una historia única a lo largo de las siete misiones.",
  },
  {
    title: "Microlearning",
    what: "Unidades breves y focalizadas para reducir carga cognitiva.",
    applied:
      "Cada misión se resuelve en segmentos cortos (aprox. 5–10 min) con un objetivo claro.",
  },
  {
    title: "Aprendizaje Basado en Escenarios",
    what: "Aprendizaje mediante decisiones en situaciones auténticas.",
    applied:
      "Recepción, phishing, ética, riesgos y simulación final requieren decidir y recibir feedback.",
  },
  {
    title: "Gamificación",
    what: "Elementos de juego al servicio de la motivación y el avance.",
    applied:
      "Misiones, progreso, credencial, insignias y certificado refuerzan el sentido de logro.",
  },
  {
    title: "Feedback inmediato",
    what: "Retroalimentación formativa justo después de la acción.",
    applied:
      "Sofía y los estados de actividad explican el porqué de cada acierto o error.",
  },
  {
    title: "Evaluación auténtica",
    what: "Evidencia de desempeño en tareas reales, no en exámenes descontextualizados.",
    applied:
      "Las evidencias son decisiones, clasificaciones y simulaciones del primer día laboral.",
  },
] as const;

export const gagneEvents = [
  {
    title: "Captar la atención",
    how: "Hero narrativo, video de bienvenida y llegada a las 08:00 con Sofía.",
  },
  {
    title: "Informar objetivos",
    how: "Cada misión declara qué competencia se practicará antes de interactuar.",
  },
  {
    title: "Presentar contenido",
    how: "Timeline, identidad expandible, áreas, recursos y señales de riesgo.",
  },
  {
    title: "Guiar",
    how: "Sofía acompaña con explicaciones, audio y retroalimentación pedagógica.",
  },
  {
    title: "Practicar",
    how: "Matching, clasificación, escenarios y hotspots de decisión.",
  },
  {
    title: "Retroalimentar",
    how: "Feedback inmediato correcto/incorrecto con justificación de Sofía.",
  },
  {
    title: "Evaluar",
    how: "Evaluación continua por escenarios y cierre auténtico en el reto final.",
  },
  {
    title: "Transferir",
    how: "Simulación integrada y certificado que proyectan la aplicación al puesto real.",
  },
] as const;

/** Progresión cognitiva predominante derivada del diseño de misiones del IDD/Maestro. */
export const bloomProgression = [
  {
    level: "Comprender",
    missions: "M1 · M2",
    focus: "Identidad, incorporación y estructura de NovaTech.",
  },
  {
    level: "Aplicar",
    missions: "M3 · M5 · M6",
    focus: "Valores, riesgos ocupacionales y buenas prácticas digitales.",
  },
  {
    level: "Analizar",
    missions: "M4 · M6",
    focus: "Distinguir señales éticas y de phishing en contextos reales.",
  },
  {
    level: "Evaluar",
    missions: "M7",
    focus: "Integrar criterios y justificar decisiones en la simulación final.",
  },
] as const;

export const evaluationTypes = [
  {
    title: "Formativa",
    description: "Acompaña el aprendizaje misión a misión con corrección oportuna.",
  },
  {
    title: "Auténtica",
    description: "Mide desempeño en situaciones del primer día laboral.",
  },
  {
    title: "Basada en escenarios",
    description: "La evidencia surge de decisiones contextualizadas.",
  },
  {
    title: "Retroalimentación inmediata",
    description: "Cada respuesta recibe explicación pedagógica al instante.",
  },
  {
    title: "Evaluación continua",
    description: "Sin examen tradicional: el avance se demuestra en la práctica.",
  },
] as const;

export const didacticResources = [
  {
    title: "Video",
    why: "Sitúa emocionalmente al colaborador en la bienvenida institucional.",
  },
  {
    title: "Audio",
    why: "Humaniza la guía de Sofía y refuerza el acompañamiento andragógico.",
  },
  {
    title: "Timeline",
    why: "Resume la historia de NovaTech sin saturación textual.",
  },
  {
    title: "Accordion",
    why: "Permite explorar identidad (propósito, misión, visión, valores) a demanda.",
  },
  {
    title: "Flashcards",
    why: "Segmenta conceptos clave en unidades microlearning.",
  },
  {
    title: "Hotspots",
    why: "Activa exploración espacial para detectar riesgos ocupacionales.",
  },
  {
    title: "Matching",
    why: "Verifica comprensión de áreas y funciones con práctica activa.",
  },
  {
    title: "Drag & Drop",
    why: "Entrena secuencias y clasificaciones de ciberseguridad.",
  },
  {
    title: "Escenarios",
    why: "Traduce competencias a decisiones del puesto de trabajo.",
  },
  {
    title: "Quiz contextual",
    why: "Comprueba criterio sin romper la narrativa del día.",
  },
  {
    title: "Certificado",
    why: "Cierra el recorrido con evidencia visible de finalización.",
  },
  {
    title: "Recurso descargable",
    why: "Extiende el aprendizaje más allá de la sesión (guía / ética / portal).",
  },
] as const;

export const achievementIndicators = [
  {
    competency: "Identidad organizacional",
    activity: "Timeline + identidad expandible + matching",
    evidence: "Relaciones área–función correctas",
    success: "Empareja correctamente las funciones clave",
  },
  {
    competency: "Cultura / valores",
    activity: "Historias y escenarios de valores",
    evidence: "Decisión alineada al valor observado",
    success: "Reconoce el valor en la acción cotidiana",
  },
  {
    competency: "Ética profesional",
    activity: "Caso interactivo / clasificación",
    evidence: "Justificación de la decisión ética",
    success: "Protege información y actúa con integridad",
  },
  {
    competency: "Seguridad ocupacional",
    activity: "Hotspots e identificación de riesgos",
    evidence: "Riesgos detectados y reportados",
    success: "Identifica y responde ante condiciones inseguras",
  },
  {
    competency: "Ciberseguridad",
    activity: "Clasificación phishing / simulación de correo",
    evidence: "Clasificación correcta de señales de riesgo",
    success: "Distingue phishing de comunicación legítima",
  },
  {
    competency: "Integración del primer día",
    activity: "Simulación final + reflexión + certificado",
    evidence: "Desempeño en reto integrado",
    success: "Aplica criterios combinados en situaciones reales",
  },
] as const;

export const technicalArchitecture = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "Framer Motion",
  "LocalStorage",
  "Vercel",
] as const;

export const technicalNote =
  "Arquitectura basada en componentes reutilizables para misiones, actividades, progreso y demostración.";
