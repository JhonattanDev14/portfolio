
import SkillContent from "../SkillContent";

export default function ThreeContent({ onClose }: { onClose: () => void }) {
  const projects = [
    {
      number: "01",
      title: "Renderizado de escenas 3D",
      description:
        "Creación de escenas en navegador con geometrías, materiales, luces y cámaras utilizando Three.js.",
      technologies: ["Three.js", "React Three Fiber", "Next.js"],
    },
    {
      number: "02",
      title: "Carga de modelos 3D",
      description:
        "Integración de modelos GLB en escenas y configuración de sus materiales y transformaciones.",
      technologies: ["Blender", "GLB", "3D Modeling"],
    },
    {
      number: "03",
      title: "Interacción y animación",
      description:
        "Gestión de interacción con objetos, control de cámara y reproducción de animaciones dentro de una escena.",
      technologies: ["Three.js", "React Three Fiber", "Blender"],
    },
  ];

  return (
    <SkillContent label="Three.js" onClose={onClose}>
      <div className="relative py-2">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
          Web 3D · Interactive Experiences
        </p>

        <h2 className="break-words text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">
          Three.js
        </h2>

        <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300 shadow-[0_0_15px_rgba(236,72,153,0.5)]" />

        <p className="mt-8 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Utilizo Three.js para renderizar escenas 3D en el navegador. Trabajo con geometrías, materiales, iluminación, cámaras, modelos GLB, animaciones e interacción con objetos.
      </p>
      </div>

      <div className="border-t border-white/10 pt-6">
        <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
          Capacidades técnicas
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
            Scene Development
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Construcción de escenas 3D con modelos, materiales, iluminación,
            cámaras y composición visual.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fuchsia-200/70">
            Interaction & Animation
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Integración de controles, navegación de cámara y animaciones
            para crear experiencias interactivas.
          </p>
        </div>
      </div>

      <ul
        aria-label="Tecnologías relacionadas"
        className="mt-6 flex flex-wrap gap-2"
      >
        {[
          "Three.js",
          "React Three Fiber",
          "Drei",
          "Blender",
          "GLB",
          "WebGL",
          "3D Animation",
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
