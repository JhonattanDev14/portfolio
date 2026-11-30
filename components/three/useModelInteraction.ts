"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ThreeEvent } from "@react-three/fiber";
import type { Object3D } from "three";

type ModelInteractionOptions = {
  targets: string[];
  enabled: boolean;
  onSelect?: (objectName: string) => void;
};

function findInteractionTarget(object: Object3D, targets: Set<string>) {
  let current: Object3D | null = object;
  while (current) {
    if (targets.has(current.name)) return current.name;
    current = current.parent;
  }
  return null;
}

/** Shows a pointer over configured GLB nodes and reports the clicked node. */
export function useModelInteraction({
  targets,
  enabled,
  onSelect,
}: ModelInteractionOptions) {
  const [hoveredTarget, setHoveredTarget] = useState<string | null>(null);
  const targetsRef = useRef(new Set(targets));

  useEffect(() => {
    targetsRef.current = new Set(targets);
  }, [targets]);

  useEffect(() => {
    if (!enabled) setHoveredTarget(null);
  }, [enabled]);

  const handlePointerOver = useCallback((event: ThreeEvent<PointerEvent>) => {
    if (!enabled) return;
    const target = findInteractionTarget(event.object, targetsRef.current);
    if (!target) return;
    event.stopPropagation();
    setHoveredTarget(target);
  }, [enabled]);

  const handlePointerOut = useCallback((event: ThreeEvent<PointerEvent>) => {
    if (!enabled) return;
    const target = findInteractionTarget(event.object, targetsRef.current);
    if (!target) return;
    setHoveredTarget((current) => current === target ? null : current);
  }, [enabled]);

  const handleClick = useCallback((event: ThreeEvent<MouseEvent>) => {
    if (!enabled) return;
    const target = findInteractionTarget(event.object, targetsRef.current);
    if (!target) return;
    event.stopPropagation();
    onSelect?.(target);
  }, [enabled, onSelect]);

  useEffect(() => {
    if (!hoveredTarget || typeof document === "undefined") return;
    const previousCursor = document.body.style.cursor;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = previousCursor;
    };
  }, [hoveredTarget]);

  return {
    onPointerOver: handlePointerOver,
    onPointerOut: handlePointerOut,
    onClick: handleClick,
  };
}
