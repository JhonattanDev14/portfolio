
import SkillContent from "../SkillContent";

const projects = [
  {
    number: "01",
    title: "Gesti?n de cambios",
    description:
      "Organización del código en repositorios y seguimiento de cambios mediante el historial de Git.",
    technologies: [
      "Git",
      "GitHub",
      "Next.js",
      "TypeScript",
    ],
  },
  {
    number: "02",
    title: "Commits e historial",
    description:
      "Registro de cambios en commits y consulta del historial para seguir la evolución del código.",
    technologies: [
      "Git",
      "GitHub",
      "Expo",
      "React Native",
    ],
  },
  {
    number: "03",
    title: "Colaboración en GitHub",
    description:
      "Gestión de repositorios remotos y registro de cambios mediante commits.",
    technologies: [
      "Git",
      "Commits",
      "Repositories",
      "Version Control",
    ],
  },
];

export default function GitHubContent({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <SkillContent label="GitHub" onClose={onClose}>
      <div className="grid gap-8 py-2 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
            Control de versiones · Gestión de código
          </p>

          <h2 className="text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">
            GitHub
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300" />
        </div>

        <span className="font-mono text-5xl font-black text-cyan-200/20">
          GIT
        </span>
      </div>

      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Utilizo Git para registrar cambios y mantener el historial del código, y GitHub para alojar y gestionar repositorios. Trabajo con commits para registrar cambios y consultar el historial del código.
      </p>

      <div className="mt-9 border-t border-white/10 pt-7">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
            Prácticas de control de versiones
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
          Version Control / Code Management / Development
        </p>
      </footer>
    </SkillContent>
  );
}
