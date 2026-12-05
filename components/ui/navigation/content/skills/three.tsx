import SkillContent from "../SkillContent";
export default function ThreeContent({ onClose }: { onClose: () => void }) {
  return <SkillContent surfaceClassName="backdrop-blur-2xl"  onClose={onClose} title="Three.js" category="Gráficos 3D" description="Librería de JavaScript para crear experiencias 3D en el navegador." tags={["JavaScript", "WebGL"]} />;
}
