
import SkillContent from "../SkillContent";

const projects = [
  {
    number: "01",
    title: "Interfaces y navegación móvil",
    description:
      "Construcción de interfaces y formularios en React Native, con navegación entre pantallas mediante Expo Router.",
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
      "Expo Router",
    ],
  },
  {
    number: "02",
    title: "Persistencia local",
    description:
      "Integración de SQLite para almacenar y consultar datos localmente desde una aplicación móvil.",
    technologies: [
      "SQLite",
      "React Native",
      "TypeScript",
    ],
  },
  {
    number: "03",
    title: "Servicios de plataforma",
    description:
      "Integración de autenticación con Google y exploración de Google Drive para gestionar acceso y copias de seguridad.",
    technologies: [
      "Google Sign-In",
      "Google Drive API",
      "Expo",
    ],
  },
  {
    number: "04",
    title: "Compilación para Android",
    description:
      "Configuración de EAS Build para generar paquetes Android instalables y realizar pruebas en dispositivos.",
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
        Utilizo Expo con React Native y TypeScript para construir interfaces móviles, formularios y navegación. También manejo persistencia local con SQLite y el flujo de compilación para Android mediante EAS Build.
      </p>

      <div className="mt-9 border-t border-white/10 pt-7">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
            Capacidades técnicas
          </h3>

          <span className="font-mono text-[10px] text-fuchsia-300/70">
            {String(projects.length).padStart(2, "0")} ÁREAS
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

