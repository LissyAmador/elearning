import { defineCourse } from "@/content";

export const novatechCourse = defineCourse({
  id: "course-novatech-first-day",
  slug: "novatech",
  title: "Bienvenido a NovaTech: Tu primer día",
  description:
    "Una experiencia de onboarding para vivir tu primer día laboral en NovaTech.",
  durationMinutes: 50,
  competencies: [
    "Cultura organizacional",
    "Ética profesional",
    "Seguridad ocupacional",
    "Ciberseguridad",
    "Comunicación",
    "Toma de decisiones",
  ],
  theme: "violet",
  version: 1,
  missions: [
    {
      id: "mission-welcome",
      slug: "bienvenida",
      title: "Tu llegada a NovaTech",
      description:
        "Llegas al edificio, activas tu credencial y conoces la identidad de NovaTech.",
      durationMinutes: 6,
      objective:
        "Reconocer la llegada, la identidad organizacional y el inicio del recorrido.",
      status: "available",
      icon: "sparkles",
      blocks: [],
    },
    {
      id: "mission-purpose",
      slug: "proposito",
      title: "Conoce NovaTech",
      description:
        "Comprende la identidad, el propósito, la cultura y la estructura de NovaTech.",
      durationMinutes: 6,
      objective:
        "Reconocer la identidad organizacional, la estructura y los recursos del primer día.",
      status: "locked",
      icon: "compass",
      blocks: [],
    },
    {
      id: "mission-culture",
      slug: "cultura",
      title: "Así vivimos nuestra cultura",
      description:
        "Tu primera tarea: decidir ante un correo sospechoso y reconocer señales de phishing.",
      durationMinutes: 8,
      objective: "Aplicar criterio de ciberseguridad ante un mensaje dudoso.",
      status: "locked",
      icon: "heart-handshake",
      blocks: [],
    },
    {
      id: "mission-team",
      slug: "tripulacion",
      title: "Conoce a tu tripulación",
      description:
        "Una solicitud difícil pone a prueba tu criterio ético con el equipo.",
      durationMinutes: 8,
      objective:
        "Proteger información confidencial y actuar con respeto e integridad.",
      status: "locked",
      icon: "users",
      blocks: [],
    },
    {
      id: "mission-tools",
      slug: "herramientas",
      title: "Prepara tus herramientas",
      description:
        "Recorre las instalaciones: riesgos, ergonomía, evacuación y reporte.",
      durationMinutes: 7,
      objective:
        "Identificar hotspots de seguridad ocupacional y responder ante emergencias.",
      status: "locked",
      icon: "wrench",
      blocks: [],
    },
    {
      id: "mission-security",
      slug: "seguridad",
      title: "Activa el modo seguro",
      description:
        "Simulación integrada: cliente, correo, ética, confidencialidad y emergencia.",
      durationMinutes: 7,
      objective:
        "Conectar competencias en una secuencia de decisiones del primer día.",
      status: "locked",
      icon: "shield-check",
      blocks: [],
    },
    {
      id: "mission-launch",
      slug: "primera-mision",
      title: "Tu primera misión NovaTech",
      description:
        "Cierra el día con reflexión, perfil de competencias y certificado.",
      durationMinutes: 8,
      objective:
        "Reflexionar, revisar el perfil descriptivo y obtener el certificado.",
      status: "locked",
      icon: "rocket",
      blocks: [],
    },
  ],
});
