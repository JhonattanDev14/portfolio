"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { AnimationMixer, LoopOnce, Vector3 } from "three";
import type { Matrix4, Mesh } from "three";
import ProjectsScreenInterface from "./ProjectsScreenInterface";

const MONITOR_PATH = "/models/Monitor.glb";
const SCREEN_ANCHOR_NAME = "MonitorScreenDebug";
const SCREEN_SURFACE_NAME = "MonitorScreen";

type DisplayAnchor = {
  matrixWorld: Matrix4;
  width: number;
  height: number;
};

export default function MonitorPowerInteraction({
  enabled,
}: {
  enabled: boolean;
}) {
  const { scene, animations } = useGLTF(MONITOR_PATH);

  const displayAnchor = useMemo<DisplayAnchor | null>(() => {
    // Measure the screen mesh at the existing presentation animation's final
    // pose. This clone is only used to read transforms and does not alter the
    // model instance rendered by the scene.
    const measuredScene = scene.clone(true);
    const mixer = new AnimationMixer(measuredScene);
    const duration = animations.reduce(
      (longest, animation) => Math.max(longest, animation.duration),
      0,
    );

    for (const animation of animations) {
      const action = mixer.clipAction(animation);
      action.setLoop(LoopOnce, 1);
      action.clampWhenFinished = true;
      action.play();
    }
    if (duration > 0) mixer.update(duration);
    measuredScene.updateMatrixWorld(true);

    const anchor = measuredScene.getObjectByName(SCREEN_ANCHOR_NAME);
    const screen = measuredScene.getObjectByName(SCREEN_SURFACE_NAME) as Mesh | null;
    if (!anchor || !screen?.isMesh) {
      console.warn("Monitor: no se encontraron el Empty o la malla de pantalla en el GLB.");
      return null;
    }

    screen.geometry.computeBoundingBox();
    const bounds = screen.geometry.boundingBox;
    if (!bounds) return null;

    const size = bounds.getSize(new Vector3());
    const worldScale = screen.getWorldScale(new Vector3());

    return {
      // Save the Empty's full world matrix. Its position and orientation are
      // not reconstructed from another object or from the camera.
      matrixWorld: anchor.matrixWorld.clone(),
      width: size.x * Math.abs(worldScale.x),
      height: size.y * Math.abs(worldScale.y),
    };
  }, [animations, scene]);

  if (!displayAnchor) return null;

  return (
    <group matrix={displayAnchor.matrixWorld} matrixAutoUpdate={false}>
      <ProjectsScreenInterface
        visible={enabled}
        worldWidth={displayAnchor.width}
        worldHeight={displayAnchor.height}
      />
    </group>
  );
}

useGLTF.preload(MONITOR_PATH);
