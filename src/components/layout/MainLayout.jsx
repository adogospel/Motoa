import {
  useEffect,
} from "react";

import {
  Outlet,
  useLocation,
} from "react-router";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";

import ScrollProgress from "@/components/common/ScrollProgress";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import OrganizationSchema from "@/components/common/OrganizationSchema";

import {
  ScrollTrigger,
} from "@/lib/gsap";

const MainLayout = () => {
  const {
    pathname,
  } = useLocation();

  useEffect(() => {
    const refresh =
      () => {
        ScrollTrigger.refresh();
      };

    const frame =
      requestAnimationFrame(
        refresh
      );

    window.addEventListener(
      "load",
      refresh,
      {
        once: true,
      }
    );

    const images =
      document.querySelectorAll(
        "img"
      );

    images.forEach(
      (image) => {
        if (!image.complete) {
          image.addEventListener(
            "load",
            refresh,
            {
              once: true,
            }
          );
        }
      }
    );

    return () => {
      cancelAnimationFrame(
        frame
      );

      window.removeEventListener(
        "load",
        refresh
      );

      images.forEach(
        (image) => {
          image.removeEventListener(
            "load",
            refresh
          );
        }
      );
    };
  }, [pathname]);

  return (
    <div
      className="
        min-h-screen
        bg-white
      "
    >
      <OrganizationSchema />

      <a
        href="#page-content"
        className="mtts-skip-link"
      >
        Aller au contenu
      </a>

      <ScrollProgress />

      <Header />

      <div
        id="page-content"
        tabIndex={-1}
      >
        <PageTransition>
          <Outlet />
        </PageTransition>
      </div>

      <Footer />

      <WhatsAppButton />
    </div>
  );
};

export default MainLayout;