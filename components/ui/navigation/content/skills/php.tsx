import SkillContent from "../SkillContent";
export default function PhpContent({ onClose }: { onClose: () => void }) {
  return <SkillContent surfaceClassName="backdrop-blur-2xl"  onClose={onClose} title="PHP" category="Lenguaje" description="Lenguaje usado para desarrollar funcionalidades del lado del servidor." tags={["Backend", "Web"]} />;
}
