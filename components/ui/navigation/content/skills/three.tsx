
import SkillContent from "../SkillContent";

export default function ThreeContent({ onClose }: { onClose: () => void }) {
  const projects = [
    {
      number: "01",
      title: "Interactive 3D Portfolio",
      description:
        "Desarrollo de una experiencia web tridimensional donde diseñé e integré una habitación interactiva con escritorio, elementos decorativos y una presentación visual de mis habilidades.",
      technologies: ["Three.js", "React Three Fiber", "Next.js"],
    },
    {
      number: "02",
      title: "3D Modeling & Integration",
      description:
        "Creación de escenarios y objetos en Blender, preparación de modelos y exportación en formato GLB para integrarlos en escenas interactivas del navegador.",
      technologies: ["Blender", "GLB", "3D Modeling"],
    },
    {
      number: "03",
      title: "Interactive Objects & Animations",
      description:
        "Implementación de interacciones con objetos 3D, navegación mediante cámara y animaciones creadas en Blender para enriquecer la experiencia.",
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
          Utilizo Three.js para crear experiencias tridimensionales
          interactivas en el navegador, integrando modelos, cámaras,
          iluminación y animaciones dentro de aplicaciones web.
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
