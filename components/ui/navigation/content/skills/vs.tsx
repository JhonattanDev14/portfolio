
import SkillContent from "../SkillContent";

export default function VSCodeContent({
  onClose,
}: {
  onClose: () => void;
}) {
  const workflows = [
    {
      number: "01",
      title: "Web Development",
      description:
        "Entorno de trabajo para desarrollar aplicaciones con Next.js, React, TypeScript y Laravel, organizando archivos, componentes y estructuras del proyecto.",
      tools: ["Next.js", "React", "TypeScript", "PHP"],
    },
    {
      number: "02",
      title: "Mobile Development",
      description:
        "Utilización de herramientas de desarrollo para trabajar con Expo, React Native y TypeScript, ejecutar proyectos y gestionar dependencias.",
      tools: ["Expo", "React Native", "Terminal"],
    },
    {
      number: "03",
      title: "Development Workflow",
      description:
        "Integración de terminal, control de versiones y extensiones para administrar cambios, ejecutar comandos y mejorar el flujo de trabajo.",
      tools: ["Git", "GitHub", "Extensions"],
    },
  ];

  return (
    <SkillContent label="Visual Studio Code" onClose={onClose}>
      <div className="relative py-2">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
          Developer Tools · IDE
        </p>

        <h2 className="break-words text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">
          Visual Studio Code
        </h2>

        <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300 shadow-[0_0_15px_rgba(236,72,153,0.5)]" />

        <p className="mt-8 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
          Es mi entorno principal de desarrollo. Lo utilizo para escribir,
          organizar y depurar código, integrando herramientas que se adaptan
          a las necesidades de cada proyecto.
        </p>
      </div>

      <div className="border-t border-white/10 pt-6">
        <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
          Workflows & Applications
        </h3>

        <div className="space-y-6">
          {workflows.map((workflow) => (
            <article
              key={workflow.number}
              className="border-l border-fuchsia-400/40 pl-4"
            >
              <span className="font-mono text-[10px] text-fuchsia-300">
                WORKFLOW / {workflow.number}
              </span>

              <h4 className="mt-2 text-lg font-bold text-white">
                {workflow.title}
              </h4>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                {workflow.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {workflow.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11px] text-cyan-50/80"
                  >
                    {tool}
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
            Development Environment
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Uso de terminal integrada, extensiones, explorador de archivos y
            herramientas de edición para gestionar proyectos.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fuchsia-200/70">
            Version Control
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Integración con Git y GitHub para mantener el historial de cambios
            y administrar el código fuente.
          </p>
        </div>
      </div>

      <ul
        aria-label="Herramientas relacionadas"
        className="mt-6 flex flex-wrap gap-2"
      >
        {[
          "VS Code",
          "Git",
          "GitHub",
          "Terminal",
          "Extensions",
          "Debugging",
          "TypeScript",
          "AI Coding Tools",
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
