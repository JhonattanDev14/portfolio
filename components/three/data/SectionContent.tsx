import type { SceneModel } from "./Models";

/**
 * Models presented after the camera reaches each navigation point.
 * Add a SceneModel entry to a section to load and animate its GLB.
 */
export const sectionContent: Record<string, SceneModel[]> = {
  projects: [],
  skills: [
    {
      id: "colectibles",
      path: "/models/Colectibles.glb",
      animationSpeed: 2.5,
      shadows: true,
      delay: 0,
      interactionTargets: [
        "nextEmp",
        "phpEmp",
        "laravelEmp",
        "threeEmp",
        "tsEmp",
        "blenderEmp",
        "githubEmp",
        "vsEmp",
        "mysqlEmp",
        "expoEmp",
      ],
    },
  ],
  aboutMe: [],
};

export type SectionInteraction = "monitorPower";

export const sectionInteractions: Record<string, SectionInteraction[]> = {
  projects: ["monitorPower"],
  skills: [],
  aboutMe: [],
};
