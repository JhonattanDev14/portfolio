"use client";

import { useEffect, useRef, type ReactNode } from "react";

type SkillContentProps = {
  label: string;
  children: ReactNode;
  surfaceClassName?: string;
  onClose: () => void;
};

/** Shared visual shell and interaction handling for technology panels. */
export default function SkillContent({
  label,
  children,
  surfaceClassName = "",
  onClose,
}: SkillContentProps) {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !panelRef.current?.contains(event.target)
      ) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <section
      ref={panelRef}
      aria-label={label}
      aria-modal="true"
      role="dialog"
      className={`
        skill-content skill-content-enter ${surfaceClassName}
        group pointer-events-auto fixed left-[clamp(5rem,42vw,56rem)] right-6 top-1/2 z-[61]
        flex h-[min(78dvh,46rem)] w-auto max-w-none -translate-y-1/2 flex-col isolate overflow-hidden
        rounded-[2rem] border border-cyan-200/20 text-white
        shadow-[0_0_60px_rgba(236,72,153,0.13),0_0_100px_rgba(34,211,238,0.08)]
        backdrop-blur-2xl
      `}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-24 -top-32 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-[100px]" />
        <div className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-fuchsia-400/80 to-transparent" />
      </div>

      <div className="relative flex min-h-0 min-w-0 flex-1 flex-col p-[clamp(1.25rem,3vw,2rem)]">
        <header className="mb-7 flex shrink-0 items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-100/70">
              Technology archive
            </span>
          </div>
          <span className="shrink-0 font-mono text-[10px] tracking-widest text-white/30">
            SYSTEM / 01
          </span>
        </header>

        <div className="skill-content-body min-h-0 flex-1">
          {children}
        </div>

        <footer className="mt-8 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
            Digital experience / Portfolio
          </span>
          <span className="font-mono text-[10px] text-cyan-300/60">
            ONLINE ●
          </span>
        </footer>
      </div>

      <button
        aria-label="Cerrar contenido"
        onClick={onClose}
        type="button"
        className="
          absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center
          rounded-full border border-white/15 bg-white/[0.04] text-lg text-white/60
          transition-all duration-300 hover:rotate-90 hover:border-fuchsia-400/60
          hover:bg-fuchsia-400/15 hover:text-white focus-visible:outline
          focus-visible:outline-2 focus-visible:outline-fuchsia-300
        "
      >
        ×
      </button>
    </section>
  );
}
