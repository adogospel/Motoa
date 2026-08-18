import { useRef } from "react";
import {
  Container,
  MapPinned,
  Route,
  Truck,
} from "lucide-react";

import ContainerWrapper from "@/components/common/Container";
import Button from "@/components/common/Button";
import SectionHeading from "@/components/common/SectionHeading";

import useGsapReveal from "@/hooks/useGsapReveal";

const capabilities = [
  {
    icon: Container,
    title: "Transport de conteneurs",
  },
  {
    icon: Route,
    title: "Longues distances",
  },
  {
    icon: MapPinned,
    title: "Cameroun & CEMAC",
  },
];

const FleetSection = () => {
  const sectionRef = useRef(null);

  useGsapReveal(sectionRef, {
    y: 45,
    duration: 0.9,
  });

  return (
    <section
      ref={sectionRef}
      className="
        mtts-section
        overflow-hidden
        bg-white
      "
    >
      <ContainerWrapper>
        <div
          className="
            grid
            items-center
            gap-14
            lg:grid-cols-[1fr_0.95fr]
            lg:gap-20
          "
        >
          <div>
            <div data-reveal>
              <SectionHeading
                eyebrow="Notre flotte"
                title="Une solution transport prête à prendre la route."
                description="MTTS dispose d'une solution de transport par camion pour assurer l'acheminement des conteneurs au Cameroun et vers les pays de la zone CEMAC."
              />
            </div>

            <div
              data-reveal
              className="
                mt-9
                grid
                gap-3
                sm:grid-cols-3
              "
            >
              {capabilities.map(
                ({
                  icon: Icon,
                  title,
                }) => (
                  <div
                    key={title}
                    className="
                      rounded-2xl
                      border
                      border-mtts-navy-950/[0.07]
                      bg-mtts-ice-50
                      p-5
                    "
                  >
                    <Icon
                      size={21}
                      className="text-mtts-blue-600"
                    />

                    <p
                      className="
                        mt-4
                        text-sm
                        font-bold
                        leading-5
                        text-mtts-navy-950
                      "
                    >
                      {title}
                    </p>
                  </div>
                )
              )}
            </div>

            <div
              data-reveal
              className="mt-9"
            >
              <Button to="/contact">
                Organiser un transport
              </Button>
            </div>
          </div>

          <div
            data-reveal
            className="
              relative
              mx-auto
              w-full
              max-w-[650px]
            "
          >
            <div
              className="
                aspect-[5/4]
                overflow-hidden
                rounded-[30px]
                bg-mtts-ice-100
                sm:rounded-[38px]
              "
            >
              <img
                src="/images/home/fleet-truck.jpg"
                alt="Camion de transport de conteneurs"
                loading="lazy"
                className="
                  h-full
                  w-full
                  object-cover
                "
              />
            </div>

            <div
              className="
                absolute
                -bottom-6
                left-5
                flex
                max-w-[280px]
                items-center
                gap-4
                rounded-[22px]
                bg-mtts-navy-950
                p-5
                text-white
                shadow-premium
                sm:-left-6
                sm:bottom-8
              "
            >
              <div
                className="
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-mtts-blue-500
                "
              >
                <Truck size={21} />
              </div>

              <p
                className="
                  font-display
                  text-sm
                  font-semibold
                  leading-6
                "
              >
                Du terminal jusqu'à votre
                destination finale.
              </p>
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
};

export default FleetSection;