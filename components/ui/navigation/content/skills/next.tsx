import SkillContent from "../SkillContent";
export default function NextContent({ onClose }: { onClose: () => void }) {
  return <SkillContent surfaceClassName="backdrop-blur-2xl"  onClose={onClose} title="Next.js" category="Framework web" description="Framework de React para crear aplicaciones web." tags={["React", "Web"]} />;
}
