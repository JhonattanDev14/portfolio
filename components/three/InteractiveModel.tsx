"use client";

import type { ReactNode } from "react";
import { useModelInteraction } from "./useModelInteraction";

type InteractiveModelProps = {
  targets: string[];
  enabled: boolean;
  onSelect?: (objectName: string) => void;
  children: ReactNode;
};

/** Adds pointer and click behavior around a model without coupling it to its loader. */
export default function InteractiveModel({
  targets,
  enabled,
  onSelect,
  children,
}: InteractiveModelProps) {
  const interaction = useModelInteraction({ targets, enabled, onSelect });

  return (
    <group
      onPointerOver={enabled ? interaction.onPointerOver : undefined}
      onPointerOut={enabled ? interaction.onPointerOut : undefined}
      onClick={enabled ? interaction.onClick : undefined}
    >
      {children}
    </group>
  );
}
