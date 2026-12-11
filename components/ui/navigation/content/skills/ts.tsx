
import SkillContent from "../SkillContent";

export default function TypeScriptContent({
  onClose,
}: {
  onClose: () => void;
}) {
  const projects = [
    {
      number: "01",
      title: "Tipado de componentes",
      description:
        "Definición de props, referencias y estados para describir componentes e interacciones en interfaces React.",
      technologies: ["TypeScript", "Next.js", "React Three Fiber"],
    },
    {
      number: "02",
      title: "Modelado de datos",
      description:
        "Uso de tipos e interfaces para representar datos y definir contratos entre componentes de React Native.",
      technologies: ["TypeScript", "React Native", "Expo"],
    },
    {
      number: "03",
      title: "Tipado y mantenimiento",
      description:
        "Aplicación de tipos para hacer explícitas las estructuras de datos y detectar incompatibilidades durante el desarrollo.",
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
        Utilizo TypeScript para definir tipos, interfaces y contratos de componentes. También aplico tipado a estados, referencias y estructuras de datos en aplicaciones React y React Native.
      </p>
      </div>

      <div className="border-t border-white/10 pt-6">
        <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
          Prácticas de tipado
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
