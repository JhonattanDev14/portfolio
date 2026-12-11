
import SkillContent from "../SkillContent";

export default function NextJsContent({ onClose }: { onClose: () => void }) {
  const projects = [
    {
      number: "01",
      title: "Componentes y páginas",
      description:
        "Composición de interfaces con componentes React reutilizables y organización de páginas en Next.js.",
      technologies: ["Next.js", "React", "TypeScript"],
    },
    {
      number: "02",
      title: "Rutas y renderizado",
      description:
        "Configuración de rutas y construcción de vistas con las capacidades de renderizado de Next.js.",
      technologies: ["Next.js", "React", "TypeScript"],
    },
  ];

  return (
    <SkillContent label="Next.js" onClose={onClose}>
      <div className="relative py-2">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
          Full stack · React
        </p>

        <h2 className="break-words text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">
          Next.js
        </h2>

        <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300 shadow-[0_0_15px_rgba(236,72,153,0.5)]" />

        <p className="mt-8 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Utilizo Next.js para desarrollar aplicaciones web con React y TypeScript. Organizo componentes, páginas y rutas, y trabajo con las opciones de renderizado y funcionalidades del framework según las necesidades de la aplicación.
      </p>
      </div>

      <div className="border-t border-white/10 pt-6">
        <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
          Capacidades de desarrollo web
        </h3>

        <div className="space-y-6">
          {projects.map((project) => (
            <article
              key={project.number}
              className="border-l border-fuchsia-400/40 pl-4"
            >
              <span className="font-mono text-[10px] text-fuchsia-300">
                ÁREA / {project.number}
              </span>

              <h4 className="mt-2 text-lg font-bold text-white">
                {project.title}
              </h4>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11px] text-cyan-50/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
            Desarrollo web
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Construcción de interfaces, organización de páginas y componentes
            reutilizables mediante React y Next.js.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fuchsia-200/70">
            Ecosistema
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Integración con TypeScript y herramientas del ecosistema frontend
            para desarrollar aplicaciones mantenibles.
          </p>
        </div>
      </div>

      <ul
        aria-label="Tecnologías relacionadas"
        className="mt-6 flex flex-wrap gap-2"
      >
        {["React", "TypeScript", "Tailwind CSS", "App Router", "Web Development"].map(
          (tag) => (
            <li
              key={tag}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11px] text-cyan-50/80"
            >
              {tag}
            </li>
          )
        )}
      </ul>
    </SkillContent>
  );
}
