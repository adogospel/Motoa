import {
  useRef,
} from "react";

import Container from "@/components/common/Container";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

const PageHeader = ({
  eyebrow,
  title,
  description,
}) => {
  const headerRef =
    useRef(null);

  useGSAP(
    () => {
      const mm =
        gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline =
            gsap.timeline({
              defaults: {
                ease:
                  "power3.out",
              },
            });

          timeline
            .fromTo(
              "[data-page-eyebrow]",
              {
                y: 18,
                autoAlpha: 0,
              },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.6,
              }
            )

            .fromTo(
              "[data-page-title]",
              {
                y: 34,
                autoAlpha: 0,
              },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.85,
              },
              0.12
            )

            .fromTo(
              "[data-page-description]",
              {
                y: 22,
                autoAlpha: 0,
              },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
              },
              0.3
            );
        }
      );

      mm.add(
        "(prefers-reduced-motion: reduce)",
        () => {
          gsap.set(
            [
              "[data-page-eyebrow]",
              "[data-page-title]",
              "[data-page-description]",
            ],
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
        headerRef,
    }
  );

  return (
    <section
      ref={headerRef}
      className="
        relative
        isolate
        overflow-hidden
        bg-mtts-navy-950
        pb-20
        pt-36
        text-white
        sm:pb-24
        sm:pt-40
        md:pb-28
        md:pt-44
        lg:pt-48
      "
    >
      <div
        className="
          pointer-events-none
          absolute
          -right-32
          -top-52
          -z-10
          h-[560px]
          w-[560px]
          rounded-full
          bg-mtts-blue-500/20
          blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -bottom-48
          -left-32
          -z-10
          h-[460px]
          w-[460px]
          rounded-full
          bg-mtts-blue-700/20
          blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          -z-20
          opacity-[0.07]
        "
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)",

          backgroundSize:
            "72px 72px",
        }}
      />

      <Container
        className="
          relative
          z-10
        "
      >
        {eyebrow && (
          <div
            data-page-eyebrow
            className="
              mtts-eyebrow
              mb-6
              flex
              items-center
              gap-3
              text-mtts-blue-300
            "
          >
            <span
              className="
                h-px
                w-8
                bg-mtts-blue-300
              "
            />

            {eyebrow}
          </div>
        )}

        <h1
          data-page-title
          className="
            max-w-5xl
            font-display
            text-[clamp(2.7rem,6vw,5.8rem)]
            font-semibold
            leading-[1]
            tracking-[-0.055em]
            text-white
          "
        >
          {title}
        </h1>

        {description && (
          <p
            data-page-description
            className="
              mt-7
              max-w-2xl
              text-[15px]
              leading-7
              text-white/70
              sm:text-base
              md:text-lg
              md:leading-8
            "
          >
            {description}
          </p>
        )}
      </Container>
    </section>
  );
};

export default PageHeader;