import SkillContent from "../SkillContent";

export default function ReactContent({ onClose }: { onClose: () => void }) {
  return (
    <SkillContent label="React" onClose={onClose}>
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fuchsia-300">Interfaces · Componentes</p>
      <h2 className="text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.95] tracking-[-0.06em]">React</h2>
      <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-300" />
      <p className="mt-8 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">Construyo interfaces como piezas reutilizables que responden a los datos y acciones de las personas.</p>
      <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
        <p className="text-sm leading-6 text-slate-300"><strong className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-cyan-200/70">Experiencia</strong>Composición de componentes, estado e interacciones para mantener una interfaz consistente.</p>
        <p className="text-sm leading-6 text-slate-300"><strong className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-fuchsia-200/70">Aplicación práctica</strong>Experiencias web dinámicas como este portfolio, con navegación y contenido que se actualiza por sección.</p>
      </div>
      <ul className="mt-6 flex flex-wrap gap-2">{["Componentes", "Hooks", "TypeScript", "Next.js"].map((tag) => <li key={tag} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11px] text-cyan-50/80">{tag}</li>)}</ul>
    </SkillContent>
  );
}
