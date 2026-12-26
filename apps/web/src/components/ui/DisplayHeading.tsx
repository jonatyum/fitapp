import { useRef } from "react";
import { gsap, reducedMotion, SplitText, useGSAP } from "../../motion";

function RisingText({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const split = SplitText.create(root.current, {
        type: "lines",
        mask: "lines",
        linesClass: "display-line",
        aria: "none",
      });
      gsap.fromTo(
        split.lines,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.7,
          ease: "power4.out",
          stagger: 0.08,
          onComplete: () => split.revert(),
        },
      );
    },
    { scope: root },
  );

  return (
    <span className="display-text" ref={root}>
      {text}
    </span>
  );
}

export function DisplayHeading({
  as: Tag = "h1",
  text,
  small = false,
}: {
  as?: "h1" | "h2" | "legend";
  text: string;
  small?: boolean;
}) {
  return (
    <Tag className={small ? "display-heading sm" : "display-heading"}>
      <RisingText key={text} text={text} />
    </Tag>
  );
}
