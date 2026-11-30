export type SceneModel = {
    id: string;
    path: string;
    delay?: number;
    animationSpeed?: number;
    shadows?: boolean;
    interactionTargets?: string[];
};

export const sceneModels: SceneModel[] = [

    {
        id: "chair",
        path: "/models/Chair.glb",
        delay: 0,
        animationSpeed: 3,
        shadows: true,
    },

    {
        id: "desk",
        path: "/models/Desk.glb",
        delay: 800,
        animationSpeed: 3,
        shadows: true,
    },

    {
        id: "pc-gamer",
        path: "/models/PCGamer.glb",
        delay: 1800,
        animationSpeed: 3,
        shadows: true,
    },

    {
        id: "monitor",
        path: "/models/Monitor.glb",
        delay: 2500,
        animationSpeed: 2,
        shadows: true,
    },

    {
        id: "keyboard",
        path: "/models/KeyBoard.glb",
        delay: 2900,
        animationSpeed: 2,
        shadows: true,
    },

    {
        id: "headset",
        path: "/models/Headset.glb",
        delay: 3300,
        animationSpeed: 2,
        shadows: true,
    },

    {
        id: "second-desk",
        path: "/models/secondDesk.glb",
        delay: 4000,
        animationSpeed: 2,
        shadows: true,
    },

    {
        id: "mitt-cirkel",
        path: "/models/MittCirkel.glb",
        delay: 4500,
        animationSpeed: 2,
        shadows: true,
    },

];
