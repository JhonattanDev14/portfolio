"use client";

import { useEffect, useRef } from "react";
import type { SkillInfo } from "@/components/three/data/SkillInfo";

type SkillInfoPanelProps = {
  skill: SkillInfo;
  onClose: () => void;
};

export default function SkillInfoPanel({ skill, onClose }: SkillInfoPanelProps) {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !panelRef.current?.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [onClose]);

  return (
    <div className="fixed bottom-4 left-20 right-4 z-[60] max-h-[70vh] overflow-y-auto sm:bottom-auto sm:left-[15rem] sm:right-auto sm:top-1/2 sm:max-h-[min(80vh,42rem)] sm:w-96 sm:max-w-[calc(100vw-17rem)] sm:-translate-y-1/2">
      <section
        ref={panelRef}
        aria-labelledby="skill-info-title"
        className="relative w-full overflow-hidden rounded-2xl border border-cyan-200/25 bg-[#07101d]/95 p-6 text-white shadow-[0_0_45px_rgba(34,211,238,0.16)] backdrop-blur-xl sm:p-8"
        role="dialog"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

        <button
          aria-label="Cerrar información"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xl text-slate-300 transition hover:border-cyan-200/60 hover:bg-cyan-300/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200"
          onClick={onClose}
          type="button"
        >
          ×
        </button>

        <div className="relative pr-10">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-200/80">
            {skill.category}
          </p>
          <h2 id="skill-info-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {skill.title}
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
            {skill.description}
          </p>
        </div>

        {skill.tags.length > 0 && (
          <ul className="relative mt-7 flex flex-wrap gap-2" aria-label="Temas relacionados">
            {skill.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-cyan-100/20 bg-cyan-200/[0.07] px-3 py-1.5 font-mono text-xs text-cyan-50/90"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
