export const MOTION_EASE = {
  cyberOut: "power4.out",
  cyberInOut: "expo.inOut",
  snappy: "power3.out",
} as const;

export const MOTION_DURATION = {
  fast: 0.25,
  base: 0.55,
  slow: 0.9,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
