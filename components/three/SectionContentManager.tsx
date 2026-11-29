"use client";

import { useEffect, useState } from "react";
import AnimatedModel from "./AnimatedModel";
import { navigationService } from "./NavigationService";
import { sectionContent } from "./data/SectionContent";

/** Shows the configured animated models for the section reached by the camera. */
export default function SectionContentManager() {
  const [visitedSections, setVisitedSections] = useState<string[]>([]);

  useEffect(() => {
    return navigationService.subscribeToSection((sectionId) => {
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
          {(sectionContent[sectionId] ?? []).map((model) => (
            <AnimatedModel
              key={`${sectionId}:${model.id}`}
              {...model}
            />
          ))}
        </group>
      ))}
    </>
  );
}
