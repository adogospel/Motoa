import {
  ReactLenis,
  useLenis,
} from "lenis/react";

import {
  ScrollTrigger,
} from "@/lib/gsap";

const ScrollTriggerSync = () => {
  useLenis(() => {
    ScrollTrigger.update();
  });

  return null;
};

const lenisOptions = {
  autoRaf: true,

  smoothWheel: true,

  wheelMultiplier: 0.95,

  touchMultiplier: 1,

  syncTouch: false,

  orientation:
    "vertical",

  gestureOrientation:
    "vertical",

  anchors: true,

  overscroll: true,

  stopInertiaOnNavigate:
    true,

  respectReducedMotion:
    true,

  duration: 1,

  easing: (t) =>
    Math.min(
      1,
      1.001 -
        Math.pow(
          2,
          -10 * t
        )
    ),
};

const SmoothScrollProvider = ({
  children,
}) => {
  return (
    <ReactLenis
      root
      options={
        lenisOptions
      }
    >
      <ScrollTriggerSync />

      {children}
    </ReactLenis>
  );
};

export default SmoothScrollProvider;