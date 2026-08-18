import {
  useEffect,
} from "react";

import {
  useLocation,
} from "react-router";

import {
  useLenis,
} from "lenis/react";

import {
  ScrollTrigger,
} from "@/lib/gsap";

const useScrollToTop = () => {
  const {
    pathname,
  } = useLocation();

  const lenis =
    useLenis();

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(
        0,
        {
          immediate: true,
          force: true,
        }
      );
    } else {
      window.scrollTo(
        0,
        0
      );
    }

    const frame =
      requestAnimationFrame(
        () => {
          ScrollTrigger.refresh();
        }
      );

    return () => {
      cancelAnimationFrame(
        frame
      );
    };
  }, [
    pathname,
    lenis,
  ]);
};

export default useScrollToTop;