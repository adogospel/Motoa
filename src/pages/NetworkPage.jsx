import {
  useRef,
} from "react";

import {
  ArrowRight,
  Building2,
  MapPin,
  Route,
  Ship,
  Truck,
} from "lucide-react";

import Container from "@/components/common/Container";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";

import {
  logisticsNetwork,
  offices,
} from "@/data/locations";

import useGsapReveal from "@/hooks/useGsapReveal";
import usePageTitle from "@/hooks/usePageTitle";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

const corridors = [
  {
    origin:
      "Douala / Kribi",

    destination:
      "Cameroun",

    description:
      "Distribution et transport national.",
  },

  {
    origin:
      "Douala / Kribi",

    destination:
      "Tchad",

    description:
      "Transit vers l'hinterland.",
  },

  {
    origin:
      "Douala / Kribi",

    destination:
      "RCA",

    description:
      "Transit vers la République centrafricaine.",
  },

  {
    origin:
      "Cameroun",

    destination:
      "Gabon",

    description:
      "Solutions de transport et flux régionaux.",
  },
];

const NetworkPage = () => {
  const pageRef =
    useRef(null);

  usePageTitle(
    "Notre réseau"
  );

  useGsapReveal(
    pageRef,
    {
      y: 40,
      duration: 0.85,
    }
  );

  useGSAP(
    () => {
      const mm =
        gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-route-progress]",
            {
              scaleX: 0,
            },
            {
              scaleX: 1,

              ease: "none",

              scrollTrigger: {
                trigger:
                  "[data-route-section]",

                start:
                  "top 70%",

                end:
                  "bottom 70%",

                scrub: 0.7,
              },
            }
          );
        }
      );

      return () =>
        mm.revert();
    },
    {
      scope: pageRef,
    }
  );

  return (
    <main
      ref={pageRef}
      className="
        overflow-hidden
        bg-white
      "
    >
      <PageHeader
        eyebrow="Afrique Centrale"
        title="Au cœur des corridors logistiques de la sous-région."
        description="Depuis Douala et Kribi, MTTS accompagne les marchandises vers le Cameroun et plusieurs pays de l'hinterland et de la zone CEMAC."
      />

      <section
        className="
          mtts-section
          bg-white
        "
      >
        <Container>
          <div
            className="
              grid
              items-center
              gap-14
              lg:grid-cols-2
              lg:gap-20
            "
          >
            <div data-reveal>
              <SectionHeading
                eyebrow="Point de départ"
                title="Douala et Kribi, deux portes d'entrée stratégiques."
                description="Les ports de Douala et de Kribi constituent des points importants pour les opérations prises en charge par MTTS avant le transit ou le transport vers la destination finale."
              />

              <div
                className="
                  mt-10
                  grid
                  gap-4
                  sm:grid-cols-2
                "
              >
                <div
                  className="
                    rounded-[24px]
                    border
                    border-mtts-navy-950/[0.07]
                    bg-mtts-ice-50
                    p-6
                  "
                >
                  <Ship
                    size={22}
                    className="
                      text-mtts-blue-600
                    "
                  />

                  <h3
                    className="
                      mt-6
                      text-lg
                      font-semibold
                    "
                  >
                    Douala
                  </h3>

                  <p
                    className="
                      mt-2
                      text-sm
                      leading-6
                      text-mtts-slate-600
                    "
                  >
                    Direction générale
                    MTTS à Bali-Douala.
                  </p>
                </div>

                <div
                  className="
                    rounded-[24px]
                    border
                    border-mtts-navy-950/[0.07]
                    bg-mtts-ice-50
                    p-6
                  "
                >
                  <Ship
                    size={22}
                    className="
                      text-mtts-blue-600
                    "
                  />

                  <h3
                    className="
                      mt-6
                      text-lg
                      font-semibold
                    "
                  >
                    Kribi
                  </h3>

                  <p
                    className="
                      mt-2
                      text-sm
                      leading-6
                      text-mtts-slate-600
                    "
                  >
                    Une agence MTTS
                    dédiée aux
                    opérations dans la
                    zone.
                  </p>
                </div>
              </div>
            </div>

            <div
              data-reveal
              className="
                aspect-[5/4]
                overflow-hidden
                rounded-[34px]
                bg-mtts-ice-100
              "
            >
              <img
                src="/images/home/hero-port.jpg"
                alt="Port et conteneurs"
                className="
                  h-full
                  w-full
                  object-cover
                "
              />
            </div>
          </div>
        </Container>
      </section>

      <section
        data-route-section
        className="
          mtts-section
          relative
          overflow-hidden
          bg-mtts-navy-950
          text-white
        "
      >
        <div
          className="
            absolute
            inset-0
            opacity-[0.05]
          "
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",

            backgroundSize:
              "76px 76px",
          }}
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
              max-w-4xl
            "
          >
            <SectionHeading
              eyebrow="Corridors"
              title="Du Cameroun vers l'hinterland."
              description="Les solutions MTTS permettent d'organiser les opérations nécessaires à l'acheminement des marchandises vers différentes destinations de la sous-région."
              inverse
            />
          </div>

          <div
            className="
              relative
              mt-14
            "
          >
            <div
              className="
                absolute
                left-0
                right-0
                top-[30px]
                hidden
                h-px
                bg-white/10
                lg:block
              "
            />

            <div
              data-route-progress
              className="
                absolute
                left-0
                right-0
                top-[30px]
                hidden
                h-[2px]
                origin-left
                bg-gradient-to-r
                from-mtts-blue-500
                to-mtts-blue-300
                lg:block
              "
            />

            <div
              className="
                relative
                grid
                gap-4
                lg:grid-cols-4
              "
            >
              {corridors.map(
                (
                  corridor,
                  index
                ) => (
                  <article
                    data-reveal
                    key={
                      corridor.destination
                    }
                    className="
                      relative
                      rounded-[24px]
                      border
                      border-white/10
                      bg-white/[0.04]
                      p-6
                      backdrop-blur-sm
                      lg:border-0
                      lg:bg-transparent
                      lg:p-4
                    "
                  >
                    <div
                      className="
                        flex
                        h-[60px]
                        w-[60px]
                        items-center
                        justify-center
                        rounded-full
                        border-[6px]
                        border-mtts-navy-950
                        bg-mtts-blue-500
                        font-display
                        text-xs
                        font-bold
                        shadow-xl
                      "
                    >
                      {String(
                        index + 1
                      ).padStart(
                        2,
                        "0"
                      )}
                    </div>

                    <div
                      className="
                        mt-7
                      "
                    >
                      <p
                        className="
                          text-xs
                          font-bold
                          uppercase
                          tracking-[0.1em]
                          text-white/35
                        "
                      >
                        {
                          corridor.origin
                        }
                      </p>

                      <div
                        className="
                          mt-3
                          flex
                          items-center
                          gap-2
                        "
                      >
                        <ArrowRight
                          size={17}
                          className="
                            text-mtts-blue-300
                          "
                        />

                        <h3
                          className="
                            text-xl
                            font-semibold
                            text-white
                          "
                        >
                          {
                            corridor.destination
                          }
                        </h3>
                      </div>

                      <p
                        className="
                          mt-3
                          text-sm
                          leading-7
                          text-white/50
                        "
                      >
                        {
                          corridor.description
                        }
                      </p>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </Container>
      </section>

      <section
        className="
          mtts-section
          bg-mtts-ice-50
        "
      >
        <Container>
          <div
            data-reveal
            className="
              mx-auto
              max-w-4xl
            "
          >
            <SectionHeading
              eyebrow="Couverture"
              title="Des destinations connectées à nos solutions."
              description="Notre réseau logistique est centré sur le Cameroun et plusieurs marchés de la sous-région."
              align="center"
            />
          </div>

          <div
            className="
              mt-14
              grid
              gap-4
              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            {logisticsNetwork.map(
              (location) => (
                <article
                  data-reveal
                  key={
                    location.id
                  }
                  className="
                    rounded-[26px]
                    border
                    border-mtts-navy-950/[0.07]
                    bg-white
                    p-7
                  "
                >
                  <div
                    className="
                      flex
                      items-start
                      justify-between
                    "
                  >
                    <div
                      className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-full
                        bg-mtts-blue-500
                        font-display
                        text-xs
                        font-bold
                        text-white
                      "
                    >
                      {
                        location.code
                      }
                    </div>

                    <MapPin
                      size={18}
                      className="
                        text-mtts-blue-500
                      "
                    />
                  </div>

                  <h3
                    className="
                      mt-8
                      text-xl
                      font-semibold
                    "
                  >
                    {
                      location.name
                    }
                  </h3>

                  <p
                    className="
                      mt-2
                      text-sm
                      text-mtts-slate-500
                    "
                  >
                    {
                      location.role
                    }
                  </p>

                  {location.cities && (
                    <div
                      className="
                        mt-5
                        flex
                        flex-wrap
                        gap-2
                      "
                    >
                      {location.cities.map(
                        (city) => (
                          <span
                            key={
                              city
                            }
                            className="
                              rounded-full
                              bg-mtts-ice-50
                              px-3
                              py-1.5
                              text-xs
                              font-bold
                              text-mtts-slate-600
                            "
                          >
                            {city}
                          </span>
                        )
                      )}
                    </div>
                  )}
                </article>
              )
            )}
          </div>
        </Container>
      </section>

      <section
        className="
          mtts-section
          bg-white
        "
      >
        <Container>
          <div
            data-reveal
            className="
              max-w-4xl
            "
          >
            <SectionHeading
              eyebrow="Implantations MTTS"
              title="Des points de contact au service de vos opérations."
            />
          </div>

          <div
            className="
              mt-12
              grid
              gap-4
              lg:grid-cols-3
            "
          >
            {offices.map(
              (office) => (
                <article
                  data-reveal
                  key={
                    office.id
                  }
                  className="
                    rounded-[26px]
                    border
                    border-mtts-navy-950/[0.07]
                    bg-mtts-ice-50
                    p-7
                  "
                >
                  <Building2
                    size={22}
                    className="
                      text-mtts-blue-600
                    "
                  />

                  <p
                    className="
                      mt-8
                      text-[10px]
                      font-extrabold
                      uppercase
                      tracking-[0.14em]
                      text-mtts-blue-600
                    "
                  >
                    {office.type}
                  </p>

                  <h3
                    className="
                      mt-2
                      text-xl
                      font-semibold
                    "
                  >
                    {office.city ||
                      office.country}
                  </h3>

                  <p
                    className="
                      mt-3
                      text-sm
                      leading-6
                      text-mtts-slate-600
                    "
                  >
                    {office.address ||
                      office.country}
                  </p>
                </article>
              )
            )}
          </div>

          <div
            data-reveal
            className="
              mt-12
            "
          >
            <Button
              to="/contact"
            >
              Contacter une agence
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default NetworkPage;