export const navigationMotion = {
  menu: {
    duration: 0.5,
    offsetX: -18,
  },
  hotspot: {
    duration: 0.35,
    offsetY: 7,
    initialScale: 0.72,
    stagger: 0.5,
  },
} as const;

export function getHotspotEntranceDelay(index: number) {
  return index * navigationMotion.hotspot.stagger;
}
