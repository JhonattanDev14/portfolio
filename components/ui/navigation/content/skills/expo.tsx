import SkillContent from "../SkillContent";

export default function ExpoContent({ onClose }: { onClose: () => void }) {
  return (
    <SkillContent
      surfaceClassName="backdrop-blur-2xl"
      onClose={onClose}
      title="Expo"
      category="Framework de desarrollo móvil"
      description="Plataforma basada en React Native para crear, desarrollar y desplegar aplicaciones móviles multiplataforma."
      tags={["React Native", "TypeScript", "iOS", "Android"]}
    />
  );
}
