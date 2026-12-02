"use client";

import { useCallback, useEffect, useState } from "react";
import Model3D from "./Model3D";
import type { ModelAnimationActions } from "./Model3D";
import type { SceneModel } from "./data/Models";
import { applyShadowEffects } from "./ShadowEffects";
import type { AnimationMixer, Group } from "three";

type AnimatedModelProps = SceneModel & {
    onComplete?: () => void;
    onAnimationResourcesReady?: (
        modelId: string,
        actions: ModelAnimationActions | null,
        mixer: AnimationMixer | null,
        scene: Group | null,
    ) => void;
};

export default function AnimatedModel({
    id,
    path,
    delay = 0,
    animationSpeed = 1,
    shadows = false,
    onComplete,
    onAnimationResourcesReady,
}: AnimatedModelProps) {

    const [visible, setVisible] = useState(delay === 0);

    const handleSceneLoad = useCallback((scene: Group) => {
        applyShadowEffects(scene, shadows);
    }, [shadows]);

    const handleAnimationResourcesReady = useCallback((
        actions: ModelAnimationActions | null,
        mixer: AnimationMixer | null,
        scene: Group | null,
    ) => {
        onAnimationResourcesReady?.(id, actions, mixer, scene);
    }, [id, onAnimationResourcesReady]);

    useEffect(() => {

        if (delay === 0) return;

        const timer = setTimeout(() => {
            setVisible(true);
        }, delay);

        return () => clearTimeout(timer);

    }, [delay]);


    if (!visible) return null;


    return (
        <Model3D
            path={path}
            animationSpeed={animationSpeed}
            onSceneLoad={handleSceneLoad}
            onPresentationComplete={onComplete}
            onAnimationResourcesReady={handleAnimationResourcesReady}
        />
    );
}
