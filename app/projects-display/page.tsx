import type { Metadata } from "next";
import ProjectsDisplayContent from "./ProjectsDisplayContent";

export const metadata: Metadata = {
  title: "Proyectos | Jhonattan Rojas",
  description: "Proyectos web, móviles y experiencias interactivas de Jhonattan Rojas.",
};

export default function ProjectsDisplayPage() {
  return <ProjectsDisplayContent />;
}
