
import SkillContent from "../SkillContent";

const projects = [
  {
    number: "01",
    title: "Estructura de aplicaciones backend",
    description:
      "Organización de funcionalidades y lógica de negocio en una aplicación Laravel siguiendo una arquitectura MVC.",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "MVC",
    ],
  },
  {
    number: "02",
    title: "Rutas y acceso a datos",
    description:
      "Organización de rutas y acceso a datos mediante Eloquent ORM.",
    technologies: [
      "Laravel",
      "SQL",
      "Eloquent ORM",
      "Database Design",
    ],
  },
  {
    number: "03",
    title: "Autenticación de usuarios",
    description:
      "Integración de proveedores externos para habilitar autenticación mediante cuentas de Google y Facebook.",
    technologies: [
      "Laravel",
      "Google Authentication",
      "Facebook Authentication",
    ],
  },
];

export default function LaravelContent({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <SkillContent label="Laravel" onClose={onClose}>
      <div className="grid gap-8 py-2 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
            Backend · PHP · Arquitectura MVC
          </p>

          <h2 className="text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">
            Laravel
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300" />
        </div>

        <span className="font-mono text-5xl font-black text-cyan-200/20">
          PHP
        </span>
      </div>

      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Utilizo Laravel para estructurar aplicaciones backend y lógica de negocio con PHP. Manejo el patrón MVC, rutas, autenticación, migraciones y acceso a datos con Eloquent ORM.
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
          Backend Development / PHP / Application Architecture
        </p>
      </footer>
    </SkillContent>
  );
}
