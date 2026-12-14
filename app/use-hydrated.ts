import { useSyncExternalStore } from "react";

// Keep links functional before hydration. Only expose controls once they work.
const subscribe = () => () => {};
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
