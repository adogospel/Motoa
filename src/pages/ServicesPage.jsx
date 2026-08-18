import {
  useRef,
} from "react";

import {
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import {
  Link,
} from "react-router";

import Container from "@/components/common/Container";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";

import {
  services,
} from "@/data/services";

import {
  getServiceIcon,
} from "@/lib/serviceIcons";

import useGsapReveal from "@/hooks/useGsapReveal";
import usePageTitle from "@/hooks/usePageTitle";

const ServicesPage = () => {
  const pageRef =
    useRef(null);

  usePageTitle(
    "Nos services"
  );

  useGsapReveal(
    pageRef,
    {
      y: 40,
      duration: 0.85,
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
        eyebrow="Notre expertise"
        title="Une chaîne logistique pensée dans son ensemble."
        description="Dédouanement, transit et transport : MTTS met en place des solutions adaptées aux différentes étapes de votre opération."
      />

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
              eyebrow="Solutions MTTS"
              title="De l'arrivée de la marchandise jusqu'à sa destination."
              description="Nos métiers se complètent pour assurer une meilleure continuité entre les formalités, le transit et l'acheminement."
            />
          </div>

          <div
            className="
              mt-14
              grid
              gap-5
              md:grid-cols-2
              lg:grid-cols-3
            "
          >
            {services.map(
              (
                service,
                index
              ) => {
                const Icon =
                  getServiceIcon(
                    service.icon
                  );

                return (
                  <Link
                    data-reveal
                    key={
                      service.id
                    }
                    to={`/services/${service.slug}`}
                    className="
                      group
                      relative
                      flex
                      min-h-[390px]
                      flex-col
                      overflow-hidden
                      rounded-[30px]
                      border
                      border-mtts-navy-950/[0.07]
                      bg-mtts-ice-50
                      p-7
                      transition-all
                      duration-500
                      hover:-translate-y-1.5
                      hover:border-mtts-blue-500/25
                      hover:bg-white
                      hover:shadow-card
                      sm:p-8
                    "
                  >
                    <div
                      className="
                        absolute
                        -right-20
                        -top-20
                        h-48
                        w-48
                        rounded-full
                        bg-mtts-blue-500/[0.06]
                        transition-transform
                        duration-700
                        group-hover:scale-150
                      "
                    />

                    <div
                      className="
                        relative
                        z-10
                        flex
                        items-start
                        justify-between
                      "
                    >
                      <div
                        className="
                          flex
                          h-14
                          w-14
                          items-center
                          justify-center
                          rounded-2xl
                          bg-mtts-navy-950
                          text-white
                          transition-colors
                          duration-500
                          group-hover:bg-mtts-blue-500
                        "
                      >
                        <Icon
                          size={24}
                          strokeWidth={
                            1.7
                          }
                        />
                      </div>

                      <span
                        className="
                          font-display
                          text-xs
                          font-bold
                          tracking-[0.15em]
                          text-mtts-slate-400
                        "
                      >
                        {String(
                          index + 1
                        ).padStart(
                          2,
                          "0"
                        )}
                      </span>
                    </div>

                    <div
                      className="
                        relative
                        z-10
                        mt-auto
                      "
                    >
                      <p
                        className="
                          mb-3
                          text-[10px]
                          font-extrabold
                          uppercase
                          tracking-[0.14em]
                          text-mtts-blue-600
                        "
                      >
                        {
                          service.eyebrow
                        }
                      </p>

                      <h2
                        className="
                          text-2xl
                          font-semibold
                          text-mtts-navy-950
                        "
                      >
                        {
                          service.title
                        }
                      </h2>

                      <p
                        className="
                          mt-4
                          text-sm
                          leading-7
                          text-mtts-slate-600
                        "
                      >
                        {
                          service.description
                        }
                      </p>

                      <div
                        className="
                          mt-7
                          flex
                          items-center
                          gap-2
                          text-sm
                          font-bold
                          text-mtts-blue-600
                        "
                      >
                        Découvrir

                        <ArrowUpRight
                          size={17}
                          className="
                            transition-transform
                            duration-300
                            group-hover:-translate-y-0.5
                            group-hover:translate-x-0.5
                          "
                        />
                      </div>
                    </div>
                  </Link>
                );
              }
            )}
          </div>
        </Container>
      </section>

      <section
        className="
          mtts-section
          bg-mtts-navy-950
          text-white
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
                eyebrow="Une approche intégrée"
                title="Plusieurs services. Un seul objectif : faire avancer votre marchandise."
                description="Selon votre opération, MTTS peut intervenir sur une seule prestation ou accompagner plusieurs étapes de votre chaîne logistique."
                inverse
              />

              <div
                className="
                  mt-9
                "
              >
                <Button
                  to="/contact"
                  variant="light"
                >
                  Présenter mon besoin
                </Button>
              </div>
            </div>

            <div
              data-reveal
              className="
                grid
                gap-3
              "
            >
              {[
                "Dédouanement",
                "Transit",
                "Transport",
                "Acheminement régional",
              ].map(
                (
                  item,
                  index
                ) => (
                  <div
                    key={item}
                    className="
                      flex
                      items-center
                      justify-between
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      p-5
                    "
                  >
                    <div
                      className="
                        flex
                        items-center
                        gap-4
                      "
                    >
                      <CheckCircle2
                        size={19}
                        className="
                          text-mtts-blue-300
                        "
                      />

                      <span
                        className="
                          font-display
                          text-sm
                          font-semibold
                        "
                      >
                        {item}
                      </span>
                    </div>

                    <span
                      className="
                        text-xs
                        font-bold
                        text-white/25
                      "
                    >
                      {String(
                        index + 1
                      ).padStart(
                        2,
                        "0"
                      )}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default ServicesPage;