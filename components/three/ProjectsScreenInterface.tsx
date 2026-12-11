"use client";

import { Html } from "@react-three/drei";

const FRAME_WIDTH = 960;
const SCREEN_FILL = 0.95;

export default function ProjectsScreenInterface({
  visible,
  worldWidth,
  worldHeight,
}: {
  visible: boolean;
  worldWidth: number;
  worldHeight: number;
}) {
  const distanceFactor = (400 * worldWidth * SCREEN_FILL) / FRAME_WIDTH;
  const frameHeight = (worldHeight / worldWidth) * FRAME_WIDTH;

  return (
    <Html
      transform
      center
      occlude={false}
      distanceFactor={distanceFactor}
      pointerEvents={visible ? "auto" : "none"}
      style={{ visibility: visible ? "visible" : "hidden" }}
      zIndexRange={[16777271, 16777271]}
    >
      <iframe
        title="Proyectos de Jhonattan Rojas"
        src="/projects-display"
        width={FRAME_WIDTH}
        height={frameHeight}
        scrolling="yes"
        className="block border-0 bg-[#050914]"
        style={{
          display: "block",
          width: FRAME_WIDTH,
          height: frameHeight,
          border: 0,
          overflow: "auto",
          touchAction: "pan-y",
        }}
      />
    </Html>
  );
}
