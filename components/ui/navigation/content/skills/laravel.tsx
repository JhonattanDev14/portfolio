import SkillContent from "../SkillContent";
export default function LaravelContent({ onClose }: { onClose: () => void }) {
  return <SkillContent surfaceClassName="backdrop-blur-2xl"  onClose={onClose} title="Laravel" category="Framework web" description="Framework de PHP para estructurar aplicaciones web." tags={["PHP", "Backend"]} />;
}
