import SkillContent from "../SkillContent";
export default function BlenderContent({ onClose }: { onClose: () => void }) {
  return <SkillContent surfaceClassName="backdrop-blur-2xl"  onClose={onClose} title="Blender" category="Modelado y animación 3D" description="Herramienta para crear modelos, escenas y animaciones 3D." tags={["3D", "Animación"]} />;
}
