import { useRef } from "react";
import { gsap, reducedMotion, useGSAP } from "../../motion";

const STROKES = [
  "M58 26 C54 66 62 112 57 158",
  "M112 20 C116 64 107 108 112 154",
  "M166 28 C161 70 170 114 165 160",
  "M220 22 C225 62 216 110 221 156",
];

export function TallyMural() {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap
        .timeline({ delay: 0.3 })
        .fromTo(
          ".mural-stroke",
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 0.4, ease: "power2.inOut", stagger: 0.2 },
        )
        .fromTo(
          ".mural-last",
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 0.55, ease: "power3.inOut" },
          "+=0.3",
        );
    },
    { scope: root },
  );

  return (
    <svg className="mural" ref={root} viewBox="0 0 280 180" aria-hidden="true" focusable="false">
      {STROKES.map((d) => (
        <path key={d} className="mural-stroke" d={d} />
      ))}
      <path className="mural-last" d="M18 128 C82 104 176 82 262 48" />
    </svg>
  );
}
