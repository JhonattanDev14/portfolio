import SkillContent from "../SkillContent";
export default function ExpoContent({ onClose }: { onClose: () => void }) {
  return <SkillContent
  surfaceClassName="backdrop-blur-2xl"
  onClose={onClose}
  title="MySQL"
  category="Sistema de gestión de bases de datos"
  description="Sistema relacional que permite diseñar, almacenar, consultar y administrar datos mediante SQL."
  tags={["SQL", "Bases de datos", "Relacional"]}
/>;
}
