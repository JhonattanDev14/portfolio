import SkillContent from "../SkillContent";
export default function VSCodeContent({ onClose }: { onClose: () => void }) {
  return <SkillContent surfaceClassName="backdrop-blur-2xl" onClose={onClose} title="Visual Studio Code" category="Editor de código" description="Editor para escribir y organizar código fuente." tags={["Desarrollo", "Editor"]} />;
}
