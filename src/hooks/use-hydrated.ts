import { useEffect, useState } from "react";

/**
 * Returns true once the React app has hydrated on the client. Use to gate
 * browser-only UI (like the chat widget) so it never renders during SSR.
 */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}
