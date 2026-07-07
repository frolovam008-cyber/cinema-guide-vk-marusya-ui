import { useEffect, useState } from "react";

export const useIsUnder1280 = () => {
  const [isUnder1280, setIsUnder1280] = useState(
    window.matchMedia("(max-width: 1279px)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1279px)");
    const handler = () => setIsUnder1280(media.matches);

    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  return isUnder1280;
};
