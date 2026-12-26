import { useRef } from "react";
import { gsap, reducedMotion, useGSAP } from "../../motion";

const GROUP = 5;
const STROKES = [
  { x1: 5, y1: 3, x2: 6, y2: 29 },
  { x1: 14.5, y1: 4, x2: 14, y2: 30 },
  { x1: 23, y1: 2.5, x2: 24, y2: 29 },
  { x1: 33, y1: 3.5, x2: 32.5, y2: 29.5 },
  { x1: 0.5, y1: 24, x2: 38.5, y2: 8 },
];

export function Tally({
  total,
  done,
  className = "",
}: {
  total: number;
  done: number;
  className?: string;
}) {
  const root = useRef<HTMLSpanElement>(null);
  const drawn = useRef(0);
  const groups = Array.from({ length: Math.ceil(total / GROUP) }, (_, g) =>
    STROKES.slice(0, Math.min(GROUP, total - g * GROUP)),
  );

  useGSAP(
    () => {
      const fresh = gsap.utils
        .toArray<SVGLineElement>(".tally-on")
        .filter((line) => Number(line.dataset.n) >= drawn.current);
      drawn.current = done;
      if (fresh.length && !reducedMotion()) {
        gsap.fromTo(
          fresh,
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 0.28,
            ease: "power3.out",
            stagger: Math.min(0.09, 0.8 / fresh.length),
          },
        );
      }
      return () => {
        drawn.current = 0;
      };
    },
    { scope: root, dependencies: [done] },
  );

  return (
    <span className={`tally ${className}`} ref={root} aria-hidden="true">
      {groups.map((strokes, g) => (
        <svg key={g} viewBox={`0 0 ${strokes.length < 4 ? strokes.length * 9.5 : 39} 32`}>
          {strokes.map((stroke, i) => (
            <line key={i} className="tally-ghost" {...stroke} />
          ))}
          {strokes.map((stroke, i) => {
            const n = g * GROUP + i;
            if (n >= done) return null;
            return (
              <line
                key={i}
                className={i === GROUP - 1 ? "tally-on last" : "tally-on"}
                data-n={n}
                {...stroke}
              />
            );
          })}
        </svg>
      ))}
    </span>
  );
}
