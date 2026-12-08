import gsap from 'gsap';

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function runSafeGsap(scopeRef, buildAnimation) {
  if (prefersReducedMotion() || !scopeRef?.current) {
    return () => {};
  }
  const ctx = gsap.context(() => {
    buildAnimation(gsap);
  }, scopeRef);
  return () => ctx.revert();
}
