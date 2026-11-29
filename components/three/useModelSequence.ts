"use client";

import { useCallback, useState } from "react";

/** Tracks completion signals for a set of model IDs. */
export function useModelSequence(modelIds: string[]) {
  const [completedModelIds, setCompletedModelIds] = useState<Set<string>>(
    () => new Set(),
  );

  const markModelComplete = useCallback((modelId: string) => {
    setCompletedModelIds((completed) => {
      if (completed.has(modelId)) return completed;

      const next = new Set(completed);
      next.add(modelId);
      return next;
    });
  }, []);

  const isComplete =
    modelIds.length > 0 &&
    modelIds.every((modelId) => completedModelIds.has(modelId));

  return { markModelComplete, isComplete };
}
