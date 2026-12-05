import SkillContent from "../SkillContent";
export default function GitHubContent({ onClose }: { onClose: () => void }) {
  return <SkillContent surfaceClassName="backdrop-blur-2xl"  onClose={onClose} title="GitHub" category="Control de versiones" description="Plataforma para alojar repositorios y colaborar en proyectos." tags={["Git", "Colaboración"]} />;
}
