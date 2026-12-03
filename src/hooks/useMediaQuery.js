import { useEffect, useState } from "react";

// Renvoie true tant que la media query CSS est vraie (ex. "(max-width: 719px)"),
// et se met à jour quand l'écran change de taille ou d'orientation.
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}
