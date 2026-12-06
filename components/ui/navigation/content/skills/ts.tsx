
import SkillContent from "../SkillContent";

export default function TypeScriptContent({
  onClose,
}: {
  onClose: () => void;
}) {
  const projects = [
    {
      number: "01",
      title: "Interactive 3D Portfolio",
      description:
        "Aplicación de TypeScript en una experiencia web con Next.js y React Three Fiber, definiendo propiedades, referencias, estados y estructuras para controlar escenas e interacciones 3D.",
      technologies: ["TypeScript", "Next.js", "React Three Fiber"],
    },
    {
      number: "02",
      title: "Rifast — Mobile Application",
      description:
        "Uso de TypeScript en el desarrollo de una aplicación móvil con Expo y React Native, organizando componentes, navegación y estructuras de datos.",
      technologies: ["TypeScript", "React Native", "Expo"],
    },
    {
      number: "03",
      title: "Web Applications",
      description:
        "Implementación de tipos e interfaces en proyectos web para definir contratos entre componentes, organizar información y facilitar el mantenimiento del código.",
      technologies: ["TypeScript", "React", "Next.js"],
    },
  ];

  return (
    <SkillContent label="TypeScript" onClose={onClose}>
      <div className="relative py-2">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
          Programming Language · Static Typing
        </p>

        <h2 className="break-words text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">
          TypeScript
        </h2>

        <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300 shadow-[0_0_15px_rgba(236,72,153,0.5)]" />

        <p className="mt-8 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
          Utilizo TypeScript para desarrollar aplicaciones más estructuradas y
          mantenibles, definiendo tipos e interfaces que permiten trabajar con
          datos y componentes de forma más segura y consistente.
        </p>
      </div>

      <div className="border-t border-white/10 pt-6">
        <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
          Proyectos y experiencia
        </h3>

        <div className="space-y-6">
          {projects.map((project) => (
            <article
              key={project.number}
              className="border-l border-fuchsia-400/40 pl-4"
            >
              <span className="font-mono text-[10px] text-fuchsia-300">
                PROJECT / {project.number}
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
            Type Safety
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Definición de tipos, interfaces y propiedades para mantener
            estructuras de datos claras y reducir errores durante el desarrollo.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fuchsia-200/70">
            Application Architecture
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Organización de componentes, modelos y referencias para construir
            aplicaciones escalables y fáciles de mantener.
          </p>
        </div>
      </div>

      <ul
        aria-label="Tecnologías relacionadas"
        className="mt-6 flex flex-wrap gap-2"
      >
        {[
          "TypeScript",
          "JavaScript",
          "React",
          "Next.js",
          "React Native",
          "Expo",
          "Interfaces",
          "Type Safety",
        ].map((tag) => (
          <li
            key={tag}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11px] text-cyan-50/80"
          >
            {tag}
          </li>
        ))}
      </ul>
    </SkillContent>
  );
}
