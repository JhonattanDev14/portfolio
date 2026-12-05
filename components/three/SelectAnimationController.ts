import { LoopOnce } from "three";
import type { AnimationAction, AnimationMixer, Group, Object3D, Quaternion, Vector3 } from "three";

const SELECT_ANIMATION_SPEED = 1.5;
const CONTENT_REVEAL_PROGRESS = 0.8;

type ObjectPose = {
  object: Object3D & { morphTargetInfluences?: number[] };
  position: Vector3;
  quaternion: Quaternion;
  scale: Vector3;
  morphTargetInfluences?: number[];
};

/** Plays interaction clips without coupling click handling to the GLB loader. */
export default class SelectAnimationController {
  private contentRevealTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly actions: Record<string, AnimationAction | null>,
    private readonly mixer: AnimationMixer,
    private readonly root: Group,
  ) {}

  play(animationName: string, onNearlyFinished?: () => void): boolean {
    const action = this.actions[animationName];
    if (!action) return false;

    if (this.contentRevealTimeout) clearTimeout(this.contentRevealTimeout);

    const visiblePose: ObjectPose[] = [];
    this.root.traverse((object) => {
      const animatedObject = object as Object3D & { morphTargetInfluences?: number[] };
      visiblePose.push({
        object: animatedObject,
        position: object.position.clone(),
        quaternion: object.quaternion.clone(),
        scale: object.scale.clone(),
        morphTargetInfluences: animatedObject.morphTargetInfluences?.slice(),
      });
    });

    this.mixer.stopAllAction();
    visiblePose.forEach((pose) => {
      pose.object.position.copy(pose.position);
      pose.object.quaternion.copy(pose.quaternion);
      pose.object.scale.copy(pose.scale);

      if (pose.morphTargetInfluences && pose.object.morphTargetInfluences) {
        pose.object.morphTargetInfluences.splice(
          0,
          pose.object.morphTargetInfluences.length,
          ...pose.morphTargetInfluences,
        );
      }
    });

    action.reset();
    action.timeScale = SELECT_ANIMATION_SPEED;
    action.setLoop(LoopOnce, 1);
    action.clampWhenFinished = true;
    action.play();

    const playbackDuration = action.getClip().duration / SELECT_ANIMATION_SPEED;
    const revealDelay = playbackDuration * CONTENT_REVEAL_PROGRESS;
    this.contentRevealTimeout = setTimeout(() => {
      this.contentRevealTimeout = null;
      onNearlyFinished?.();
    }, revealDelay * 1000);

    return true;
  }

  reverse(animationName: string, onFinished?: () => void): boolean {
    const action = this.actions[animationName];
    if (!action) return false;

    if (this.contentRevealTimeout) {
      clearTimeout(this.contentRevealTimeout);
      this.contentRevealTimeout = null;
    }

    const handleFinished = (event: { action: AnimationAction }) => {
      if (event.action !== action) return;
      this.mixer.removeEventListener("finished", handleFinished);
      onFinished?.();
    };

    this.mixer.addEventListener("finished", handleFinished);
    action.setLoop(LoopOnce, 1);
    action.clampWhenFinished = true;
    action.timeScale = -1;
    action.paused = false;
    action.play();
    return true;
  }
}
