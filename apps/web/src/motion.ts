import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, SplitText);

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, useGSAP, SplitText };
