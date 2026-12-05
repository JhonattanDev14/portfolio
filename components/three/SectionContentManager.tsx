"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import AnimatedModel from "./AnimatedModel";
import InteractiveModel from "./InteractiveModel";
import { navigationService } from "./NavigationService";
import { sectionContent } from "./data/SectionContent";
import SelectAnimationController from "./SelectAnimationController";
import type { ModelAnimationActions } from "./Model3D";
import type { AnimationMixer, Group } from "three";

/** Shows configured models for visited sections and coordinates their interactions. */
export default function SectionContentManager() {
  const [visitedSections, setVisitedSections] = useState<string[]>([]);
  const [activeSection, setActiveSection] = useState<string | undefined>();
  const [hasActiveSelection, setHasActiveSelection] = useState(false);
  const [isClosingSelection, setIsClosingSelection] = useState(false);
  const animationControllers = useRef(new Map<string, SelectAnimationController>());
  const activeSelection = useRef<{
    controller: SelectAnimationController;
    animationName: string;
  } | null>(null);

  const handleAnimationResourcesReady = useCallback((
    modelId: string,
    actions: ModelAnimationActions | null,
    mixer: AnimationMixer | null,
    scene: Group | null,
  ) => {
    if (actions && mixer && scene) {
      animationControllers.current.set(
        modelId,
        new SelectAnimationController(actions, mixer, scene),
      );
    } else {
      animationControllers.current.delete(modelId);
    }
  }, []);

  const handleObjectSelect = useCallback((objectName: string) => {
    if (isClosingSelection || hasActiveSelection) return;

    const objectId = objectName
      .trim()
      .replace(/\s*emp$/i, "")
      .replace(/[^a-z0-9]/gi, "")
      .toLowerCase();
    const animationName = `${objectId}_select`;
    const controller = Array.from(animationControllers.current.values()).find(
      (candidate) => candidate.play(animationName, () => {
        navigationService.selectContent(objectId);
      }),
    );

    if (!controller) {
      window.alert(`No se encontró la animación ${animationName}.`);
      return;
    }

    activeSelection.current = { controller, animationName };
    setHasActiveSelection(true);
  }, [hasActiveSelection, isClosingSelection]);

  const handleCloseSelection = useCallback(() => {
    const selection = activeSelection.current;
    activeSelection.current = null;
    setHasActiveSelection(false);
    navigationService.clearSelectedContent();

    if (!selection) {
      setIsClosingSelection(false);
      return;
    }

    setIsClosingSelection(true);
    const reversed = selection.controller.reverse(selection.animationName, () => {
      setIsClosingSelection(false);
    });

    if (!reversed) setIsClosingSelection(false);
  }, []);

  useEffect(() => {
    navigationService.registerSelectionCloseHandler(handleCloseSelection);
    return () => navigationService.registerSelectionCloseHandler(null);
  }, [handleCloseSelection]);

  useEffect(() => {
    return navigationService.subscribeToSection((sectionId) => {
      setActiveSection(sectionId);
      if (sectionId) {
        setVisitedSections((visited) =>
          visited.includes(sectionId) ? visited : [...visited, sectionId],
        );
      }
    });
  }, []);

  return (
    <>
      {visitedSections.map((sectionId) => (
        <group key={sectionId}>
          {(sectionContent[sectionId] ?? []).map((model) => {
            const { interactionTargets, ...modelContent } = model;
            const key = `${sectionId}:${model.id}`;

            if (!interactionTargets?.length) {
              return (
                <AnimatedModel
                  key={key}
                  {...modelContent}
                  onAnimationResourcesReady={handleAnimationResourcesReady}
                />
              );
            }

            return (
              <InteractiveModel
                key={key}
                targets={interactionTargets}
                enabled={activeSection === sectionId && !hasActiveSelection && !isClosingSelection}
                onSelect={handleObjectSelect}
              >
                <AnimatedModel
                  {...modelContent}
                  onAnimationResourcesReady={handleAnimationResourcesReady}
                />
              </InteractiveModel>
            );
          })}
        </group>
      ))}
    </>
  );
}
