"use client";

import { useCallback, useEffect, useState } from "react";
import AnimatedModel from "./AnimatedModel";
import InteractiveModel from "./InteractiveModel";
import { navigationService } from "./NavigationService";
import { sectionContent } from "./data/SectionContent";

/** Shows the configured animated models for the section reached by the camera. */
export default function SectionContentManager() {
  const [visitedSections, setVisitedSections] = useState<string[]>([]);
  const [activeSection, setActiveSection] = useState<string | undefined>();

  const handleObjectSelect = useCallback((objectName: string) => {
    window.alert(`Aquí es: ${objectName}`);
  }, []);

  useEffect(() => {
    return navigationService.subscribeToSection((sectionId) => {
      setActiveSection(sectionId);
      if (sectionId) {
        setVisitedSections((visited) =>
          visited.includes(sectionId)
            ? visited
            : [...visited, sectionId]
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
              return <AnimatedModel key={key} {...modelContent} />;
            }

            return (
              <InteractiveModel
                key={key}
                targets={interactionTargets}
                enabled={activeSection === sectionId}
                onSelect={handleObjectSelect}
              >
                <AnimatedModel {...modelContent} />
              </InteractiveModel>
            );
          })}
        </group>
      ))}
    </>
  );
}
