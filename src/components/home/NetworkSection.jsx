import { useRef } from "react";
import {
  ArrowRight,
  MapPin,
  Route,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

const destinations = [
  {
    code: "CM",
    country: "Cameroun",
    subtitle: "Hub principal",
    primary: true,
  },
  {
    code: "TD",
    country: "Tchad",
    subtitle: "Corridor hinterland",
  },
  {
    code: "CF",
    country: "RCA",
    subtitle: "Corridor hinterland",
  },
  {
    code: "GA",
    country: "Gabon",
    subtitle: "Zone CEMAC",
  },
];

const NetworkSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-network-content]",
            {
              y: 45,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
              },
            }
          );

          gsap.fromTo(
            "[data-network-line]",
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              duration: 1.5,
              ease: "power3.inOut",
              transformOrigin: "left center",
              scrollTrigger: {
                trigger:
                  "[data-network-map]",
                start: "top 72%",
              },
            }
          );

          gsap.fromTo(
            "[data-network-node]",
            {
              scale: 0.55,
              autoAlpha: 0,
            },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.14,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger:
                  "[data-network-map]",
                start: "top 70%",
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
        relative
        isolate
        overflow-hidden
        bg-mtts-navy-950
        py-24
        text-white
        md:py-28
        lg:py-32
      "
    >
      <div
        className="
          absolute
          inset-0
          -z-20
          opacity-[0.055]
        "
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)",
          backgroundSize:
            "76px 76px",
        }}
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-52
          top-10
          -z-10
          h-150
          w-150
          rounded-full
          bg-mtts-blue-500/15
          blur-[140px]
        "
      />

      <Container>
        <div
          data-network-content
          className="
            grid
            gap-14
            lg:grid-cols-[0.8fr_1.2fr]
            lg:items-end
          "
        >
          <div>
            <SectionHeading
              eyebrow="Notre réseau"
              title="Du port jusqu'à l'hinterland."
              description="Depuis les ports de Douala et de Kribi, MTTS organise l'acheminement des marchandises vers le Cameroun et plusieurs destinations d'Afrique Centrale."
              inverse
            />

            <div className="mt-9">
              <Button
                to="/notre-reseau"
                variant="outlineLight"
              >
                Explorer notre réseau
              </Button>
            </div>
          </div>

          <div
            className="
              rounded-[30px]
              border
              border-white/10
              bg-white/[0.04]
              p-5
              backdrop-blur-sm
              sm:p-7
              md:p-8
            "
          >
            <div
              className="
                flex
                items-center
                justify-between
                border-b
                border-white/10
                pb-5
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                <div
                  className="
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
                  <Route size={18} />
                </div>

                <div>
                  <p
                    className="
                      text-[10px]
                      font-extrabold
                      uppercase
                      tracking-[0.14em]
                      text-white/40
                    "
                  >
                    Corridor MTTS
                  </p>

                  <p
                    className="
                      mt-1
                      font-display
                      text-sm
                      font-semibold
                      text-white
                    "
                  >
                    Afrique Centrale
                  </p>
                </div>
              </div>

              <MapPin
                size={20}
                className="text-mtts-blue-300"
              />
            </div>

            <div
              data-network-map
              className="
                relative
                mt-10
                hidden
                min-h-[190px]
                items-center
                md:flex
              "
            >
              <div
                className="
                  absolute
                  left-[8%]
                  right-[8%]
                  top-1/2
                  h-px
                  -translate-y-1/2
                  bg-white/10
                "
              />

              <div
                data-network-line
                className="
                  absolute
                  left-[8%]
                  right-[8%]
                  top-1/2
                  h-[2px]
                  -translate-y-1/2
                  origin-left
                  bg-gradient-to-r
                  from-mtts-blue-500
                  to-mtts-blue-300
                "
              />

              <div
                className="
                  relative
                  z-10
                  flex
                  w-full
                  items-center
                  justify-between
                "
              >
                {destinations.map(
                  (destination) => (
                    <div
                      data-network-node
                      key={destination.code}
                      className="
                        flex
                        w-[22%]
                        flex-col
                        items-center
                        text-center
                      "
                    >
                      <div
                        className={`
                          flex
                          h-14
                          w-14
                          items-center
                          justify-center
                          rounded-full
                          border-[5px]
                          border-mtts-navy-950
                          font-display
                          text-xs
                          font-bold
                          shadow-xl
                          ${
                            destination.primary
                              ? "bg-mtts-blue-500 text-white"
                              : "bg-white text-mtts-navy-950"
                          }
                        `}
                      >
                        {destination.code}
                      </div>

                      <p
                        className="
                          mt-5
                          font-display
                          text-sm
                          font-semibold
                          text-white
                        "
                      >
                        {destination.country}
                      </p>

                      <p
                        className="
                          mt-1
                          text-[10px]
                          uppercase
                          tracking-[0.08em]
                          text-white/38
                        "
                      >
                        {destination.subtitle}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            <div
              className="
                mt-6
                space-y-3
                md:hidden
              "
            >
              {destinations.map(
                (destination, index) => (
                  <div
                    key={destination.code}
                    className="
                      flex
                      items-center
                      gap-4
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      p-4
                    "
                  >
                    <span
                      className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-mtts-blue-500
                        font-display
                        text-xs
                        font-bold
                      "
                    >
                      {destination.code}
                    </span>

                    <div className="flex-1">
                      <p
                        className="
                          font-display
                          text-sm
                          font-semibold
                        "
                      >
                        {destination.country}
                      </p>

                      <p
                        className="
                          mt-1
                          text-xs
                          text-white/45
                        "
                      >
                        {destination.subtitle}
                      </p>
                    </div>

                    {index <
                      destinations.length -
                        1 && (
                      <ArrowRight
                        size={16}
                        className="text-white/30"
                      />
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default NetworkSection;