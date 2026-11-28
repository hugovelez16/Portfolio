import type { Lang } from "./schema";

// Títulos de sección propios del CV (PDF). La web usa lib/i18n.
export const cvLabels: Record<
  Lang,
  { summary: string; skills: string; languages: string; projects: string; experience: string; education: string; otherExperience: string; role: string }
> = {
  es: {
    summary: "Perfil profesional",
    skills: "Habilidades técnicas",
    languages: "Idiomas",
    projects: "Proyectos destacados (Hands-on Experience)",
    experience: "Trayectoria profesional (Transferable Skills)",
    education: "Formación académica",
    otherExperience: "Otra experiencia",
    role: "Rol",
  },
  en: {
    summary: "Professional summary",
    skills: "Technical skills",
    languages: "Languages",
    projects: "Featured projects (Hands-on Experience)",
    experience: "Professional experience (Transferable Skills)",
    education: "Academic background",
    otherExperience: "Other experience",
    role: "Role",
  },
};
