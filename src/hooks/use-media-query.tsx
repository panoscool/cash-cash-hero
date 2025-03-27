import { useState, useEffect, useCallback } from "react";

type MediaQuery = `(min-width: ${number}px)` | `(max-width: ${number}px)`;

export function useMediaQuery(query: MediaQuery) {
  const [matches, setMatches] = useState(false);

  const updateMatches = useCallback((media: MediaQueryList | MediaQueryListEvent) => {
    setMatches(media.matches);
  }, []);

  useEffect(() => {
    const media = window.matchMedia(query);

    // Initial check
    updateMatches(media);

    const listener = (event: MediaQueryListEvent) => updateMatches(event);
    media.addEventListener("change", listener);

    return () => {
      media.removeEventListener("change", listener);
    };
  }, [query, updateMatches]);

  return matches;
}
