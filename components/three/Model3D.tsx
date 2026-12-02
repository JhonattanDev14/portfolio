"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Group, PerspectiveCamera, LoopOnce } from "three";
import type { AnimationAction, AnimationMixer } from "three";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { cameraTarget } from "./CameraTarget";

export type ModelAnimationActions = Record<string, AnimationAction | null>;

interface Model3DProps {
    path: string;

    position?: [number, number, number];
    rotation?: [number, number, number];
    scale?: number | [number, number, number];

    autoRotate?: boolean;
    rotationSpeed?: number;

    animationSpeed?: number;
    lazy?: boolean;
    delay?: number;

    onLoad?: () => void;
    onSceneLoad?: (scene: Group) => void;
    onPresentationComplete?: () => void;
    onAnimationResourcesReady?: (
        actions: ModelAnimationActions | null,
        mixer: AnimationMixer | null,
        scene: Group | null,
    ) => void;
}


function LoadedModel({ 
    path, 
    group,
    onCameraLoad,
    onLoad,
    onSceneLoad,
    onPresentationComplete,
    onAnimationResourcesReady,
    animationSpeed = 1,
}: { 
    path: string; 
    group: React.RefObject<Group | null>;
    onCameraLoad: (camera: PerspectiveCamera | null, scene: any) => void;
    onLoad?: () => void;
    onSceneLoad?: (scene : Group) => void
    onPresentationComplete?: () => void;
    onAnimationResourcesReady?: (
        actions: ModelAnimationActions | null,
        mixer: AnimationMixer | null,
        scene: Group | null,
    ) => void;
    animationSpeed?: number;
}) {

    const { scene, animations } = useGLTF(path);
    const { actions, mixer } = useAnimations(animations, group);
    const completionCallback = useRef(onPresentationComplete);
    const hasCompleted = useRef(false);

    useEffect(() => {
        completionCallback.current = onPresentationComplete;
    }, [onPresentationComplete]);

    const clonedScene = useMemo(() => scene.clone(), [scene]);

    // Avisar cuando el modelo ya está montado
    useEffect(() => {
    onLoad?.();
    onSceneLoad?.(clonedScene);
}, [clonedScene, onLoad, onSceneLoad]);


    // Obtener cámara interna del GLB
    useEffect(() => {

        const camera = clonedScene.getObjectByProperty(
            "type",
            "PerspectiveCamera"
        ) as PerspectiveCamera | null;


        if (!camera) return;

        camera.updateMatrixWorld(true);

        onCameraLoad(camera, clonedScene);

    }, [clonedScene, onCameraLoad]);


    // Prefer the dedicated presentation clip; otherwise preserve the all-clips fallback.
    useEffect(() => {
        const allActions = Object.values(actions).filter(
            (action): action is AnimationAction => action !== null && action !== undefined,
        );
        const presentationAction = actions.presentation;
        const playableActions = presentationAction
            ? [presentationAction]
            : allActions;

        const completeOnce = () => {
            if (hasCompleted.current) return;
            hasCompleted.current = true;
            completionCallback.current?.();
        };

        if (playableActions.length === 0) {
            completeOnce();
            return;
        }

        const pendingActions = new Set(playableActions);
        const handleFinished = (event: { action: AnimationAction }) => {
            pendingActions.delete(event.action);
            if (pendingActions.size === 0) completeOnce();
        };

        mixer.addEventListener("finished", handleFinished);

        playableActions.forEach((action) => {
            action.reset();
            action.timeScale = animationSpeed;
            action.setLoop(LoopOnce, 1);
            action.clampWhenFinished = true;
            action.fadeIn(0.4).play();
        });

        return () => {
            mixer.removeEventListener("finished", handleFinished);
            playableActions.forEach((action) => action.stop());
        };
    }, [actions, animations, animationSpeed, mixer]);

    useEffect(() => {
        onAnimationResourcesReady?.(actions, mixer, clonedScene);
        return () => onAnimationResourcesReady?.(null, null, null);
    }, [actions, clonedScene, mixer, onAnimationResourcesReady]);


    return (
        <primitive object={clonedScene} />
    );
}



export default function Model3D({ 
    path, 
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = 1,
    autoRotate = false, 
    rotationSpeed = 0.5,
    animationSpeed = 1,
    onLoad,
    onSceneLoad,
    onPresentationComplete,
    onAnimationResourcesReady,

}: Model3DProps) {


    const group = useRef<Group>(null);


    const handleCameraLoad = (
        camera: PerspectiveCamera | null,
        scene: any
    ) => {

        if (!camera) return;


        cameraTarget.current = camera;

    };


    useFrame((_, delta) => {

        if (!group.current) return;


        if (autoRotate) {
            group.current.rotation.y += delta * rotationSpeed;
        }

    });



    return (
        <group
            ref={group}
            position={position}
            rotation={rotation}
            scale={scale}
        >

            <Suspense fallback={null}>

                <LoadedModel
                    path={path}
                    group={group}
                    onCameraLoad={handleCameraLoad}
                    onLoad={onLoad}
                    onSceneLoad={onSceneLoad}
                    onPresentationComplete={onPresentationComplete}
                    onAnimationResourcesReady={onAnimationResourcesReady}
                    animationSpeed={animationSpeed}
                />

            </Suspense>

        </group>
    );
}
