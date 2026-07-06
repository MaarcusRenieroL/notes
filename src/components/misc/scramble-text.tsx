"use client";

import { FC, useEffect, useState } from "react";
import { useScramble } from "use-scramble";

type Props = {
  text: string;
  className?: string;
  speed?: number;
  tick?: number;
  step?: number;
  scramble?: number;
  seed?: number;
};

export const ScrambleText: FC<Props> = ({
  text,
  className = "",
  speed = 0.5,
  tick = 1,
  step = 1,
  scramble = 5,
  seed = 3,
}: Props) => {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);

    const handler = (event: MediaQueryListEvent) =>
      setReducedMotion(event.matches);
    query.addEventListener("change", handler);

    return () => query.removeEventListener("change", handler);
  }, []);

  const { ref } = useScramble({
    text,
    speed,
    tick,
    step,
    scramble,
    seed,
    overdrive: true,
  });

  // honor reduced-motion: render the text statically instead of animating it.
  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return <span ref={ref} className={className} />;
};
