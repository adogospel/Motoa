import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

const useGsapReveal = (
  scope,
  options = {}
) => {
  const {
    y = 42,

    duration = 0.9,

    start =
      "top 86%",

    once = true,

    stagger = 0,
  } = options;

  useGSAP(
    () => {
      if (
        !scope?.current
      ) {
        return;
      }

      const elements =
        gsap.utils.toArray(
          "[data-reveal]",
          scope.current
        );

      if (
        !elements.length
      ) {
        return;
      }

      const mm =
        gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          elements.forEach(
            (
              element,
              index
            ) => {
              const customDelay =
                Number(
                  element.dataset
                    .revealDelay ||
                    0
                );

              gsap.fromTo(
                element,
                {
                  autoAlpha: 0,

                  y,

                  willChange:
                    "transform, opacity",
                },
                {
                  autoAlpha: 1,

                  y: 0,

                  duration,

                  delay:
                    customDelay +
                    index *
                      stagger,

                  ease:
                    "power3.out",

                  clearProps:
                    "transform,opacity,visibility,willChange",

                  scrollTrigger: {
                    trigger:
                      element,

                    start,

                    toggleActions:
                      once
                        ? "play none none none"
                        : "play none none reverse",

                    invalidateOnRefresh:
                      true,
                  },
                }
              );
            }
          );
        }
      );

      mm.add(
        "(prefers-reduced-motion: reduce)",
        () => {
          gsap.set(
            elements,
            {
              autoAlpha: 1,
              y: 0,
              clearProps:
                "all",
            }
          );
        }
      );

      return () => {
        mm.revert();
      };
    },
    {
      scope,

      dependencies: [
        y,
        duration,
        start,
        once,
        stagger,
      ],

      revertOnUpdate:
        true,
    }
  );
};

export default useGsapReveal;