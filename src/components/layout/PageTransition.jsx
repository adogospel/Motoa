import {
  useRef,
} from "react";

import {
  useLocation,
} from "react-router";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

const PageTransition = ({
  children,
}) => {
  const wrapperRef =
    useRef(null);

  const location =
    useLocation();

  useGSAP(
    () => {
      if (
        !wrapperRef.current
      ) {
        return;
      }

      const mm =
        gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            wrapperRef.current,
            {
              autoAlpha: 0,
              y: 12,
            },
            {
              autoAlpha: 1,
              y: 0,

              duration: 0.5,

              ease:
                "power3.out",

              clearProps:
                "transform,opacity,visibility",
            }
          );
        }
      );

      mm.add(
        "(prefers-reduced-motion: reduce)",
        () => {
          gsap.set(
            wrapperRef.current,
            {
              autoAlpha: 1,
              y: 0,
              clearProps:
                "all",
            }
          );
        }
      );

      return () =>
        mm.revert();
    },
    {
      scope:
        wrapperRef,

      dependencies: [
        location.pathname,
      ],

      revertOnUpdate:
        true,
    }
  );

  return (
    <div ref={wrapperRef}>
      {children}
    </div>
  );
};

export default PageTransition;