import { useRef } from "react";
import {
  ArrowUpRight,
  Container as ContainerIcon,
  FileCheck2,
  Plane,
  Ship,
  TrainFront,
  Truck,
} from "lucide-react";

import { Link } from "react-router";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";

import { services } from "@/data/services";

import useGsapReveal from "@/hooks/useGsapReveal";

const iconMap = {
  FileCheck2,
  Container: ContainerIcon,
  Truck,
  Ship,
  Plane,
  TrainFront,
};

const ServicesSection = () => {
  const sectionRef = useRef(null);

  useGsapReveal(sectionRef, {
    y: 40,
    duration: 0.8,
  });

  return (
    <section
      ref={sectionRef}
      id="services"
      className="
        mtts-section
        relative
        overflow-hidden
        bg-mtts-ice-50
      "
    >
      <div
        className="
          pointer-events-none
          absolute
          -right-40
          top-24
          h-[500px]
          w-[500px]
          rounded-full
          bg-mtts-blue-500/[0.07]
          blur-[120px]
        "
      />

      <Container className="relative z-10">
        <div
          className="
            flex
            flex-col
            gap-8
            lg:flex-row
            lg:items-end
            lg:justify-between
          "
        >
          <div data-reveal>
            <SectionHeading
              eyebrow="Nos services"
              title="Des solutions pensées pour faire avancer vos marchandises."
              description="De la formalité douanière jusqu'au transport final, MTTS intervient sur les principales étapes de la chaîne logistique."
            />
          </div>

          <div
            data-reveal
            className="shrink-0"
          >
            <Button
              to="/services"
              variant="outline"
            >
              Tous nos services
            </Button>
          </div>
        </div>

        <div
          className="
            mt-14
            grid
            gap-4
            md:grid-cols-2
            lg:mt-16
            lg:grid-cols-3
          "
        >
          {services.map(
            (service, index) => {
              const Icon =
                iconMap[service.icon] ??
                ContainerIcon;

              return (
                <Link
                  data-reveal
                  key={service.id}
                  to={`/services/${service.slug}`}
                  className="
                    group
                    relative
                    flex
                    min-h-[330px]
                    flex-col
                    overflow-hidden
                    rounded-[28px]
                    border
                    border-mtts-navy-950/[0.07]
                    bg-white
                    p-7
                    transition-all
                    duration-500
                    hover:-translate-y-1.5
                    hover:border-mtts-blue-500/20
                    hover:shadow-card
                    sm:p-8
                  "
                >
                  <div
                    className="
                      absolute
                      right-[-80px]
                      top-[-80px]
                      h-[190px]
                      w-[190px]
                      rounded-full
                      bg-mtts-blue-500/[0.06]
                      transition-all
                      duration-700
                      group-hover:scale-[1.5]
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
                        h-13
                        w-13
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
                        size={23}
                        strokeWidth={1.7}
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
                      {String(index + 1).padStart(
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
                    <h3
                      className="
                        text-xl
                        font-semibold
                        text-mtts-navy-950
                        sm:text-2xl
                      "
                    >
                      {service.title}
                    </h3>

                    <p
                      className="
                        mt-4
                        text-sm
                        leading-7
                        text-mtts-slate-600
                      "
                    >
                      {service.description}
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
                      En savoir plus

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
  );
};

export default ServicesSection;