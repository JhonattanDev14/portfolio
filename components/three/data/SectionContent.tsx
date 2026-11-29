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
      shadows: true,
    },
  ],
  aboutMe: [],
};
