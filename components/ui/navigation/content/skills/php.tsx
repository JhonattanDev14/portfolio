
import SkillContent from "../SkillContent";

export default function PhpContent({ onClose }: { onClose: () => void }) {
  const projects = [
    {
      number: "01",
      title: "Lógica de servidor",
      description:
        "Implementación de reglas de negocio y procesamiento de solicitudes en el lado del servidor con PHP.",
      technologies: ["PHP", "Laravel", "MySQL", "Eloquent ORM"],
    },
    {
      number: "02",
      title: "Procesamiento de datos",
      description:
        "Validación y transformación de datos antes de almacenarlos o utilizarlos en la aplicación.",
      technologies: ["PHP", "SQL", "Database Design"],
    },
    {
      number: "03",
      title: "Integración con bases de datos",
      description:
        "Acceso a datos relacionales mediante consultas y herramientas de persistencia del ecosistema PHP.",
      technologies: ["PHP", "SQL", "Database Management"],
    },
    {
      number: "04",
      title: "Programación backend",
      description:
        "Organización de lógica y responsabilidades del servidor para mantener el código estructurado y reutilizable.",
      technologies: ["PHP", "SQL", "Relational Modeling"],
    },
  ];

  return (
    <SkillContent label="PHP" onClose={onClose}>
      <div className="relative py-2">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
          Programming Language · Backend
        </p>

        <h2 className="break-words text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">
          PHP
        </h2>

        <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300 shadow-[0_0_15px_rgba(236,72,153,0.5)]" />

        <p className="mt-8 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Utilizo PHP para implementar lógica de servidor, procesar datos y conectar aplicaciones con bases de datos relacionales. Lo trabajo junto con Laravel para organizar funcionalidades backend.
      </p>
      </div>

      <div className="border-t border-white/10 pt-6">
        <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
          Conocimientos de PHP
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
            Backend Development
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Implementación de lógica de negocio, funcionalidades del servidor
            y gestión de información mediante aplicaciones web.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fuchsia-200/70">
            Database Integration
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Trabajo con estructuras relacionales, consultas SQL y persistencia
            de datos para diferentes tipos de sistemas.
          </p>
        </div>
      </div>

      <ul
        aria-label="Tecnologías relacionadas"
        className="mt-6 flex flex-wrap gap-2"
      >
        {[
          "PHP",
          "Laravel",
          "MySQL",
          "SQL",
          "Eloquent ORM",
          "Prisma ORM",
          "Backend",
          "Database Design",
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
