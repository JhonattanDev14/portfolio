
import SkillContent from "../SkillContent";

const projects = [
  {
    number: "01",
    title: "Rifast — Mobile Application",
    description:
      "Desarrollo de una aplicación móvil para la gestión de rifas. Implementé interfaces, formularios, navegación entre pantallas y funcionalidades para organizar y administrar rifas desde el dispositivo.",
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
      "Expo Router",
    ],
  },
  {
    number: "02",
    title: "Local Data Management",
    description:
      "Implementación de almacenamiento local mediante SQLite para gestionar información de la aplicación, permitiendo trabajar con datos persistentes dentro del dispositivo.",
    technologies: [
      "SQLite",
      "React Native",
      "TypeScript",
    ],
  },
  {
    number: "03",
    title: "Google Authentication & Drive Integration",
    description:
      "Trabajo con la integración de autenticación de Google y exploración de funcionalidades relacionadas con Google Drive para gestionar copias de seguridad de la información de la aplicación.",
    technologies: [
      "Google Sign-In",
      "Google Drive API",
      "Expo",
    ],
  },
  {
    number: "04",
    title: "Android Build & Distribution",
    description:
      "Configuración del proceso de compilación de la aplicación para Android utilizando EAS Build, generando paquetes APK para instalación y pruebas en dispositivos.",
    technologies: [
      "EAS Build",
      "Android",
      "Expo CLI",
    ],
  },
];

export default function ExpoContent({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <SkillContent label="Expo" onClose={onClose}>
      <div className="grid gap-8 py-2 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
            Desarrollo móvil · Multiplataforma
          </p>

          <h2 className="text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">
            Expo
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300" />
        </div>

        <span className="font-mono text-5xl font-black text-cyan-200/20">
          APP
        </span>
      </div>

      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Utilizo Expo y React Native para desarrollar aplicaciones móviles
        con TypeScript, construyendo interfaces, sistemas de navegación
        y funcionalidades que aprovechan las capacidades de los
        dispositivos. Mi experiencia incluye el desarrollo de una
        aplicación completa y su preparación para distribución en Android.
      </p>

      <div className="mt-9 border-t border-white/10 pt-7">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
            Selected projects
          </h3>

          <span className="font-mono text-[10px] text-fuchsia-300/70">
            {String(projects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>

        <div className="space-y-7">
          {projects.map((project) => (
            <article
              key={project.number}
              className="relative border-l border-fuchsia-400/40 pl-5"
            >
              <span className="absolute -left-[1px] top-0 h-5 w-px bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />

              <div className="mb-2 flex items-center gap-3">
                <span className="font-mono text-[10px] text-fuchsia-300/60">
                  {project.number}
                </span>

                <h4 className="text-sm font-bold uppercase tracking-wide text-white">
                  {project.title}
                </h4>
              </div>

              <p className="text-sm leading-6 text-slate-300">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-cyan-50/70"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <footer className="mt-8 border-t border-white/10 pt-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
          Mobile Development / React Native / Android
        </p>
      </footer>
    </SkillContent>
  );
}

