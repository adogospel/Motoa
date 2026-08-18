import {
  useRef,
} from "react";

import {
  BadgeCheck,
  Globe2,
  Handshake,
  Route,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

import useGsapReveal from "@/hooks/useGsapReveal";


const reasons = [
  {
    id: "01",
    icon: BadgeCheck,
    title: "Expertise douanière",
    description:
      "Une maîtrise approfondie des procédures douanières et réglementaires pour sécuriser vos opérations et accélérer le traitement de vos marchandises.",
  },
  {
    id: "02",
    icon: Route,
    title: "Maîtrise des corridors",
    description:
      "Une connaissance opérationnelle des principaux corridors logistiques d’Afrique centrale pour assurer fluidité, rapidité et fiabilité à chaque étape.",
  },
  {
    id: "03",
    icon: Globe2,
    title: "Couverture régionale",
    description:
      "Un réseau stratégique permettant d’accompagner efficacement vos flux au Cameroun et dans plusieurs pays de la sous-région.",
  },
  {
    id: "04",
    icon: Handshake,
    title: "Accompagnement complet",
    description:
      "Un interlocuteur dédié et un suivi personnalisé de vos opérations, de la prise en charge initiale jusqu’à la livraison finale.",
  },
];


const WhyChooseUs = () => {
  const sectionRef =
    useRef(null);

  useGsapReveal(
    sectionRef
  );

  return (
    <section
      ref={sectionRef}
      className="
        mtts-section
        relative
        overflow-hidden
        bg-white
      "
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-40
          top-1/2
          h-[520px]
          w-[520px]
          -translate-y-1/2
          rounded-full
          bg-mtts-blue-500/[0.04]
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-40
          bottom-0
          h-[400px]
          w-[400px]
          rounded-full
          bg-mtts-navy-950/[0.035]
          blur-3xl
        "
      />

      <Container
        className="
          relative
          z-10
        "
      >
        <div
          data-reveal
          className="
            max-w-3xl
          "
        >
          <SectionHeading
            eyebrow="Pourquoi MTTS ?"
            title="L’expertise logistique au service de votre performance"
            description="MTTS associe expertise métier, maîtrise du terrain et accompagnement personnalisé pour simplifier et sécuriser vos opérations de transport et de transit."
          />
        </div>

        <div
          className="
            mt-12
            grid
            gap-4
            sm:grid-cols-2
            lg:mt-16
            lg:grid-cols-4
          "
        >
          {reasons.map(
            (
              reason
            ) => {
              const Icon =
                reason.icon;

              return (
                <article
                  key={
                    reason.id
                  }
                  data-reveal
                  className="
                    group
                    relative
                    overflow-hidden
                    rounded-[24px]
                    border
                    border-mtts-navy-950/[0.07]
                    bg-white
                    p-6
                    shadow-[0_12px_40px_rgba(5,16,98,0.05)]
                    transition-all
                    duration-500
                    hover:-translate-y-1
                    hover:border-mtts-blue-500/20
                    hover:shadow-[0_22px_55px_rgba(5,16,98,0.10)]
                    sm:p-7
                  "
                >
                  {/* Number */}
                  <span
                    className="
                      absolute
                      right-5
                      top-5
                      font-display
                      text-[11px]
                      font-bold
                      tracking-[0.16em]
                      text-mtts-slate-300
                      transition-colors
                      duration-300
                      group-hover:text-mtts-blue-500
                    "
                  >
                    {
                      reason.id
                    }
                  </span>

                  {/* Icon */}
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-2xl
                      bg-mtts-ice-100
                      text-mtts-blue-600
                      transition-all
                      duration-500
                      group-hover:bg-mtts-navy-950
                      group-hover:text-white
                    "
                  >
                    <Icon
                      size={22}
                      strokeWidth={
                        1.8
                      }
                    />
                  </div>

                  {/* Content */}
                  <div
                    className="
                      mt-8
                    "
                  >
                    <h3
                      className="
                        font-display
                        text-lg
                        font-bold
                        leading-tight
                        text-mtts-navy-950
                      "
                    >
                      {
                        reason.title
                      }
                    </h3>

                    <p
                      className="
                        mt-4
                        text-sm
                        leading-7
                        text-mtts-slate-600
                      "
                    >
                      {
                        reason.description
                      }
                    </p>
                  </div>

                  {/* Bottom accent */}
                  <div
                    aria-hidden="true"
                    className="
                      absolute
                      bottom-0
                      left-0
                      h-[3px]
                      w-0
                      bg-gradient-to-r
                      from-mtts-navy-950
                      via-mtts-blue-600
                      to-mtts-blue-400
                      transition-all
                      duration-500
                      group-hover:w-full
                    "
                  />
                </article>
              );
            }
          )}
        </div>
      </Container>
    </section>
  );
};


export default WhyChooseUs;