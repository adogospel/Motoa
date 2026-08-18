import { useRef } from "react";
import { useLocation } from "react-router";

import {
  gsap,
  useGSAP,
  ScrollTrigger,
} from "@/lib/gsap";

const ScrollProgress = () => {
  const progressRef =
    useRef(null);

  const { pathname } =
    useLocation();

  useGSAP(
    () => {
      if (!progressRef.current) {
        return;
      }

      gsap.set(
        progressRef.current,
        {
          scaleX: 0,
          transformOrigin:
            "left center",
        }
      );

      gsap.to(
        progressRef.current,
        {
          scaleX: 1,
          ease: "none",

          scrollTrigger: {
            trigger:
              document.documentElement,

            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        }
      );

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    },
    {
      dependencies: [pathname],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      className="
        pointer-events-none
        fixed
        left-0
        right-0
        top-0
        z-[120]
        h-[3px]
      "
    >
      <div
        ref={progressRef}
        className="
          h-full
          w-full
          origin-left
          bg-mtts-blue-500
        "
      />
    </div>
  );
};

export default ScrollProgress;