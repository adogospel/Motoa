import { useRef } from "react";
import {
  ArrowUpRight,
  Check,
} from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import SectionHeading from "@/components/common/SectionHeading";

import useGsapReveal from "@/hooks/useGsapReveal";

const points = [
  "Opérations portuaires à Douala et Kribi",
  "Prise en charge des procédures douanières",
  "Transit vers les pays de l'hinterland",
  "Solutions de transport adaptées à la destination",
];

const AboutPreview = () => {
  const sectionRef = useRef(null);

  useGsapReveal(sectionRef, {
    y: 45,
    duration: 0.85,
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="
        mtts-section
        overflow-hidden
        bg-white
      "
    >
      <Container>
        <div
          className="
            grid
            items-center
            gap-14
            lg:grid-cols-[0.92fr_1.08fr]
            lg:gap-20
          "
        >
          <div
            data-reveal
            className="
              relative
              mx-auto
              w-full
              max-w-[600px]
              lg:mx-0
            "
          >
            <div
              className="
                relative
                aspect-[4/5]
                overflow-hidden
                rounded-[30px]
                bg-mtts-ice-100
                sm:rounded-[38px]
              "
            >
              <img
                src="/images/home/about-port.jpg"
                alt="Activités portuaires et manutention de conteneurs"
                loading="lazy"
                className="
                  h-full
                  w-full
                  object-cover
                "
              />

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-mtts-navy-950/35
                  via-transparent
                  to-transparent
                "
              />
            </div>

            <div
              className="
                absolute
                -bottom-5
                right-4
                max-w-[250px]
                rounded-[24px]
                border
                border-white/60
                bg-white/95
                p-5
                shadow-premium
                backdrop-blur-xl
                sm:-right-6
                sm:bottom-8
                sm:p-6
              "
            >
              <div
                className="
                  mb-4
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  bg-mtts-blue-500
                  text-white
                "
              >
                <ArrowUpRight size={18} />
              </div>

              <p
                className="
                  font-display
                  text-base
                  font-semibold
                  leading-6
                  text-mtts-navy-950
                "
              >
                Une seule équipe pour
                accompagner toute votre
                opération logistique.
              </p>
            </div>
          </div>

          <div>
            <div data-reveal>
              <SectionHeading
                eyebrow="À propos de MTTS"
                title="Votre marchandise. Notre responsabilité."
                description="MOTOA Transport Transit et Services intervient dans le dédouanement, le transit et l'acheminement des marchandises depuis les principaux points d'entrée du Cameroun jusqu'à leur destination."
              />
            </div>

            <div
              data-reveal
              className="
                mt-8
                border-l-2
                border-mtts-blue-500
                pl-5
              "
            >
              <p
                className="
                  text-[15px]
                  leading-7
                  text-mtts-slate-600
                "
              >
                Notre intervention couvre
                aussi bien les opérations
                nationales que les corridors
                reliant le Cameroun au Tchad,
                à la République
                centrafricaine, au Gabon et
                aux autres marchés de la
                sous-région.
              </p>
            </div>

            <ul
              data-reveal
              className="
                mt-8
                grid
                gap-4
                sm:grid-cols-2
              "
            >
              {points.map((point) => (
                <li
                  key={point}
                  className="
                    flex
                    items-start
                    gap-3
                    text-sm
                    leading-6
                    text-mtts-slate-700
                  "
                >
                  <span
                    className="
                      mt-0.5
                      flex
                      h-6
                      w-6
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-mtts-blue-500/10
                      text-mtts-blue-600
                    "
                  >
                    <Check size={14} />
                  </span>

                  {point}
                </li>
              ))}
            </ul>

            <div
              data-reveal
              className="mt-10"
            >
              <Button
                to="/a-propos"
                variant="navy"
              >
                Découvrir MTTS
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutPreview;