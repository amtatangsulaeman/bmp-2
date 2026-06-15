import { useEffect, useLayoutEffect } from "react";

/**
 * useLayoutEffect throws a warning during SSR because the server cannot
 * run layout effects. GSAP setup must run synchronously before paint to
 * avoid a flash of un-animated content, so we use useLayoutEffect in the
 * browser and fall back to useEffect on the server.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
