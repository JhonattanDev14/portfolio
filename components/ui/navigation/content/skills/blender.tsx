
import SkillContent from "../SkillContent";

const projects = [
  {
    number: "01",
    title: "Interactive 3D Portfolio Scene",
    description:
      "Diseño y desarrollo de una escena 3D de escritorio y habitación. Trabajé en el modelado, iluminación, cámaras y animaciones, integrándola en una experiencia web interactiva.",
    technologies: ["Blender", "Three.js", "React Three Fiber", "GLB"],
  },
  {
    number: "02",
    title: "Tech Collectibles",
    description:
      "Transformación de logotipos tecnológicos en estatuillas 3D. Convertí gráficos SVG en geometría, trabajé sus materiales y preparé los modelos para incorporarlos a la escena del portfolio.",
    technologies: ["Inkscape", "SVG", "Blender", "GLB"],
  },
  {
    number: "03",
    title: "Procedural Particle Typography",
    description:
      "Experimentación con sistemas de partículas para generar composiciones tipográficas y construir nombres mediante elementos distribuidos en el espacio 3D.",
    technologies: ["Blender", "Particle System", "3D Typography"],
  },
  {
    number: "04",
    title: "Neon Sign Design",
    description:
      "Creación de un letrero personalizado con efecto neón. Trabajé con materiales emisivos, luces y composición para conseguir una iluminación ambiental y un acabado luminoso.",
    technologies: ["Blender", "Emission", "Area Lights", "Point Lights", "Cycles"],
  },
];

export default function BlenderContent({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <SkillContent label="Blender" onClose={onClose}>
      <div className="grid gap-8 py-2 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">
            Modelado · Animación · Arte 3D
          </p>

          <h2 className="text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">
            Blender
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300" />
        </div>

        <span className="font-mono text-5xl font-black text-cyan-200/20">
          3D
        </span>
      </div>

      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Utilizo Blender para crear experiencias y recursos visuales
        tridimensionales. Mi trabajo abarca desde el modelado y la
        composición de escenas hasta la creación de materiales,
        iluminación y animaciones, buscando integrar el 3D
        en experiencias digitales interactivas.
      </p>

      <div className="mt-9 border-t border-white/10 pt-7">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
            Selected projects
          </h3>

          <span className="font-mono text-[10px] text-fuchsia-300/70">
            {String(projects.length).padStart(2, "0")} PROJECTS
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
          3D Creation / Modeling / Interactive Experiences
        </p>
      </footer>
    </SkillContent>
  );
}

