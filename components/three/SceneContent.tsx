import { PerspectiveCamera } from "@react-three/drei";
import {
  Lights,
  Model3D,
  CameraController,
} from ".";
import { Suspense, useEffect, useState } from "react";
import { sceneModels } from "./data/Models";
import AnimatedModel from "./AnimatedModel";
import { Group } from "three";
import Navigation from "./Navigation";
import { applyShadowEffects } from "./ShadowEffects";
import { useModelSequence } from "./useModelSequence";
import SectionContentManager from "./SectionContentManager";
import type { SkillInfo } from "./data/SkillInfo";

export default function SceneContent({
  ready,
  analyserRef,
  onModelsSequenceFinish,
  onSkillSelectionChange,
  onRegisterCloseSelection,
}: {
  ready: boolean;
  analyserRef: React.RefObject<AnalyserNode | null>;
  onModelsSequenceFinish: () => void;
  onSkillSelectionChange: (skill: SkillInfo | null) => void;
  onRegisterCloseSelection: (handler: (() => void) | null) => void;
}) {

  const [showObjects, setShowObjects] = useState(false);
  const [audioWaveScene, setAudioWaveScene] = useState<Group | null>(null);
  const { markModelComplete, isComplete } = useModelSequence(
    sceneModels.map((model) => model.id),
  );
  const sequenceComplete = showObjects && isComplete;

  useEffect(() => {
    if (!sequenceComplete) return;

    onModelsSequenceFinish();
  }, [sequenceComplete, onModelsSequenceFinish]);

  return (
    <>
      
        <PerspectiveCamera
          makeDefault
          position={[0, 1, 5]}
          fov={45}
        />

        {ready && (
          <CameraController
            moveSpeed={0.09}
            rotationSpeed={0.9}
            zoomSpeed={0.01}
            endDistance={0.001}
            onCameraAnimationEnd={() => {
              setShowObjects(true);
            }}
          />
        )}

        <Lights />

        <Suspense fallback={null}>
          <SectionContentManager
            onSkillSelectionChange={onSkillSelectionChange}
            onRegisterCloseSelection={onRegisterCloseSelection}
          />
          <Model3D
            path="/models/Escene.glb"
            onSceneLoad={applyShadowEffects}
          />
          <Model3D
            path="/models/AudioWaves.glb"
            onSceneLoad={setAudioWaveScene}
          />
          {sequenceComplete && <Navigation />}
        </Suspense>

        {showObjects &&
          sceneModels.map((model) => (
            <AnimatedModel
              key={model.id}
              {...model}
              onComplete={() => markModelComplete(model.id)}
            />
          ))}
      
    </>
  );
}
