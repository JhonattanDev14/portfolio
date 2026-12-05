import SkillContent from "../SkillContent";
export default function TypeScriptContent({ onClose }: { onClose: () => void }) {
  return <SkillContent surfaceClassName="backdrop-blur-2xl"  onClose={onClose} title="TypeScript" category="Lenguaje" description="JavaScript con un sistema de tipos estáticos." tags={["JavaScript", "Tipos"]} />;
}
