export type SkillInfo = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
};

/** Editable content shown when a skill model is selected. */
export const skillInfoById: Record<string, SkillInfo> = {
  next: {
    id: "next",
    title: "Next.js",
    category: "Framework web",
    description: "Framework de React para crear aplicaciones web.",
    tags: ["React", "Web"],
  },
  php: {
    id: "php",
    title: "PHP",
    category: "Lenguaje",
    description: "Lenguaje usado para desarrollar funcionalidades del lado del servidor.",
    tags: ["Backend", "Web"],
  },
  laravel: {
    id: "laravel",
    title: "Laravel",
    category: "Framework web",
    description: "Framework de PHP para estructurar aplicaciones web.",
    tags: ["PHP", "Backend"],
  },
  three: {
    id: "three",
    title: "Three.js",
    category: "Gráficos 3D",
    description: "Librería de JavaScript para crear experiencias 3D en el navegador.",
    tags: ["JavaScript", "WebGL"],
  },
  ts: {
    id: "ts",
    title: "TypeScript",
    category: "Lenguaje",
    description: "JavaScript con un sistema de tipos estáticos.",
    tags: ["JavaScript", "Tipos"],
  },
  blender: {
    id: "blender",
    title: "Blender",
    category: "Modelado y animación 3D",
    description: "Herramienta para crear modelos, escenas y animaciones 3D.",
    tags: ["3D", "Animación"],
  },
  github: {
    id: "github",
    title: "GitHub",
    category: "Control de versiones",
    description: "Plataforma para alojar repositorios y colaborar en proyectos.",
    tags: ["Git", "Colaboración"],
  },
  vs: {
    id: "vs",
    title: "Visual Studio Code",
    category: "Editor de código",
    description: "Editor para escribir y organizar código fuente.",
    tags: ["Desarrollo", "Editor"],
  },
};
