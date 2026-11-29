"use client";

import { useEffect, useState } from "react";
import { useGLTF, useProgress } from "@react-three/drei";
import { sceneModels } from "./data/Models";
import { sectionContent } from "./data/SectionContent";

interface ResourcesProps {
  onLoaded: () => void;
}

export default function Resources({
  onLoaded,
}: ResourcesProps) {
  const { active } = useProgress();
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const sectionModels = Object.values(sectionContent).flat();
    const modelPaths = new Set([
      ...sceneModels.map((model) => model.path),
      ...sectionModels.map((model) => model.path),
    ]);

    modelPaths.forEach((path) => {
      useGLTF.preload(path);
    });

    setStarted(true);
  }, []);

  useEffect(() => {
    if (!started) return;
    if (active) return;

    onLoaded();
  }, [active, started, onLoaded]);

  return null;
}
