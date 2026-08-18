import { useRef } from "react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

import { logisticsProcess } from "@/data/process";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

const ProcessSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-process-heading]",
            {
              y: 40,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 78%",
              },
            }
          );

          gsap.fromTo(
            "[data-process-line]",
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger:
                  "[data-process-list]",
                start: "top 76%",
                end: "bottom 70%",
                scrub: 0.8,
              },
            }
          );

          gsap.fromTo(
            "[data-process-item]",
            {
              y: 35,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger:
                  "[data-process-list]",
                start: "top 75%",
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="
        mtts-section
        overflow-hidden
        bg-mtts-ice-50
      "
    >
      <Container>
        <div
          data-process-heading
          className="max-w-4xl"
        >
          <SectionHeading
            eyebrow="Notre processus"
            title="Une opération claire, de la demande jusqu'à la livraison."
            description="Chaque opération est organisée autour d'étapes simples pour assurer la prise en charge et le suivi de votre marchandise."
          />
        </div>

        <div
          data-process-list
          className="
            relative
            mt-16
            grid
            gap-4
            md:grid-cols-5
            md:gap-0
          "
        >
          <div
            className="
              absolute
              left-[10%]
              right-[10%]
              top-[31px]
              hidden
              h-px
              bg-mtts-navy-950/10
              md:block
            "
          />

          <div
            data-process-line
            className="
              absolute
              left-[10%]
              right-[10%]
              top-[31px]
              hidden
              h-[2px]
              origin-left
              bg-gradient-to-r
              from-mtts-navy-950
              to-mtts-blue-500
              md:block
            "
          />

          {logisticsProcess.map(
            (step) => (
              <article
                data-process-item
                key={step.id}
                className="
                  relative
                  z-10
                  rounded-[24px]
                  border
                  border-mtts-navy-950/[0.07]
                  bg-white
                  p-6
                  md:border-0
                  md:bg-transparent
                  md:px-4
                  md:py-0
                "
              >
                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-full
                    border-[6px]
                    border-mtts-ice-50
                    bg-mtts-navy-950
                    font-display
                    text-xs
                    font-bold
                    text-white
                    shadow-soft
                  "
                >
                  {step.number}
                </div>

                <h3
                  className="
                    mt-6
                    text-lg
                    font-semibold
                    text-mtts-navy-950
                  "
                >
                  {step.title}
                </h3>

                <p
                  className="
                    mt-3
                    text-sm
                    leading-7
                    text-mtts-slate-600
                  "
                >
                  {step.description}
                </p>
              </article>
            )
          )}
        </div>
      </Container>
    </section>
  );
};

export default ProcessSection;