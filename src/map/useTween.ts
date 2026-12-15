import { useEffect, useRef, useState } from "react";

type Mix<T> = (from: T, to: T, part: number) => T;

/** Follows a value smoothly. Someone who asked for less motion gets it at once. */
export function useTween<T>(target: T, mix: Mix<T>, ms: number, ease = (part: number) => part): T {
  const [value, setValue] = useState(target);
  const now = useRef(target);
  const how = useRef({ mix, ease });
  const goal = JSON.stringify(target); // the same numbers are the same goal

  useEffect(() => {
    const from = now.current;
    const to: T = JSON.parse(goal);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;

    function step(time: number) {
      const part = still ? 1 : Math.min(1, Math.max(0, (time - start) / ms));
      now.current = part === 1 ? to : how.current.mix(from, to, how.current.ease(part));
      setValue(now.current);
      if (part < 1) frame = requestAnimationFrame(step);
    }

    if (still) step(start);
    else frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [goal, ms]);

  return value;
}
