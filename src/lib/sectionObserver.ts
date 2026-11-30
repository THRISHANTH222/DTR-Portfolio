"use client";

/**
 * Defers heavy below-the-fold setup (e.g. GSAP ScrollTrigger or data fetches)
 * until the target element approaches the viewport via IntersectionObserver.
 * Prevents initial-load forced synchronous layouts and TBT spikes at y = 0.
 */
export function observeSectionActivation(
  element: HTMLElement,
  activate: () => void | (() => void),
  rootMargin = "550px 0px",
): () => void {
  let active = true;
  let hasActivated = false;
  let cleanup: void | (() => void);

  const runActivation = () => {
    if (!active || hasActivated) return;
    hasActivated = true;
    cleanup = activate();
  };

  if (typeof IntersectionObserver === "undefined") {
    runActivation();
    return () => {
      active = false;
      if (typeof cleanup === "function") cleanup();
    };
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        runActivation();
      }
    },
    { rootMargin },
  );

  observer.observe(element);

  return () => {
    active = false;
    observer.disconnect();
    if (typeof cleanup === "function") cleanup();
  };
}
