"use client";

import { useState } from "react";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";
import styles from "./projects-display.module.css";

export default function ProjectsDisplayContent() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedProject = selectedIndex === null ? null : projects[selectedIndex];

  return (
    <main className={styles.display}>
      <header className={styles.header}>
        <span className={styles.brand}><b>JR</b> JHONATTAN ROJAS</span>
        <span className={styles.status}><i /> ARCHIVO DE PROYECTOS</span>
      </header>

      <section className={styles.intro}>
        <p>{selectedProject ? "DETALLE DEL PROYECTO" : `01 - ${String(projects.length).padStart(2, "0")} / TRABAJO SELECCIONADO`}</p>
        <h1>{selectedProject ? selectedProject.name : <>Proyectos<span>.</span></>}</h1>
        <div>{selectedProject ? selectedProject.category : "Experiencias web, móviles e interactivas."}</div>
      </section>

      {selectedProject && selectedIndex !== null ? (
        <>
          <button className={styles.back} type="button" onClick={() => setSelectedIndex(null)}>
            <ArrowLeft aria-hidden="true" size={15} />
            <span>VOLVER A PROYECTOS</span>
          </button>
          <article className={styles.detail}>
          <div>
            <span>{String(selectedIndex + 1).padStart(2, "0")} / {selectedProject.category}</span>
            <h2>{selectedProject.name}</h2>
          </div>
          <div>
            <p>{selectedProject.description}</p>
            <h3>Contribuciones</h3>
            <ul>
              {selectedProject.details.map((detail) => (
                <li key={detail}>
                  <ChevronRight aria-hidden="true" size={14} />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <div className={styles.tags}>
              {selectedProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
          </article>
        </>
      ) : (
        <section className={styles.grid} aria-label="Proyectos">
          {projects.map((project, index) => (
            <button
              className={styles.card}
              type="button"
              key={project.name}
              onClick={() => setSelectedIndex(index)}
            >
              <span className={styles.category}>{String(index + 1).padStart(2, "0")} / {project.category}</span>
              <h2>{project.name}<ArrowUpRight aria-hidden="true" size={17} /></h2>
              <p>{project.description}</p>
              <div className={styles.tags}>
                {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            </button>
          ))}
        </section>
      )}

      <footer className={styles.footer}>
        <span>JHONATTAN ROJAS · PORTFOLIO</span>
        <span><i /> SISTEMA EN LÍNEA</span>
      </footer>
    </main>
  );
}
