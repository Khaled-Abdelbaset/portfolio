import { useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const subscribe = () => () => {};
const getServerSnapshot = () => false;

/** Matches the prerendered HTML while hydrating, then applies the visitor's preference. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, prefersReducedMotion, getServerSnapshot);
}
