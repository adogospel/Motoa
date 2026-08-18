import {
  useRef,
} from "react";

import {
  ArrowLeft,
  Check,
} from "lucide-react";

import {
  Link,
  useParams,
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

const ServiceDetailsPage = () => {
  const pageRef =
    useRef(null);

  const { slug } =
    useParams();

  const service =
    services.find(
      (item) =>
        item.slug === slug
    );

  usePageTitle(
    service?.title ||
      "Service introuvable"
  );

  useGsapReveal(
    pageRef,
    {
      y: 40,
      duration: 0.85,
    }
  );

  if (!service) {
    return (
      <main
        className="
          bg-white
        "
      >
        <PageHeader
          eyebrow="Services MTTS"
          title="Service introuvable."
          description="Le service que vous recherchez n'existe pas ou n'est plus disponible à cette adresse."
        />

        <section
          className="
            mtts-section
          "
        >
          <Container>
            <Link
              to="/services"
              className="
                inline-flex
                items-center
                gap-2
                font-bold
                text-mtts-blue-600
              "
            >
              <ArrowLeft
                size={18}
              />

              Retour aux services
            </Link>
          </Container>
        </section>
      </main>
    );
  }

  const Icon =
    getServiceIcon(
      service.icon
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
        eyebrow={
          service.eyebrow
        }
        title={
          service.heroTitle
        }
        description={
          service.description
        }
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
              gap-14
              lg:grid-cols-[0.7fr_1.3fr]
              lg:gap-20
            "
          >
            <aside
              data-reveal
              className="
                lg:sticky
                lg:top-32
                lg:self-start
              "
            >
              <div
                className="
                  rounded-[28px]
                  bg-mtts-navy-950
                  p-7
                  text-white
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
                    bg-mtts-blue-500
                  "
                >
                  <Icon
                    size={25}
                    strokeWidth={
                      1.7
                    }
                  />
                </div>

                <p
                  className="
                    mt-8
                    text-[10px]
                    font-extrabold
                    uppercase
                    tracking-[0.15em]
                    text-mtts-blue-300
                  "
                >
                  Service MTTS
                </p>

                <h2
                  className="
                    mt-2
                    text-2xl
                    font-semibold
                    text-white
                  "
                >
                  {service.title}
                </h2>

                <p
                  className="
                    mt-4
                    text-sm
                    leading-7
                    text-white/55
                  "
                >
                  Vous avez une
                  opération concernant
                  ce service ?
                </p>

                <Button
                  to="/contact"
                  variant="light"
                  className="
                    mt-7
                    w-full
                  "
                >
                  Demander un devis
                </Button>
              </div>

              <Link
                to="/services"
                className="
                  mt-5
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-bold
                  text-mtts-slate-500
                  transition-colors
                  hover:text-mtts-navy-950
                "
              >
                <ArrowLeft
                  size={16}
                />

                Tous les services
              </Link>
            </aside>

            <div>
              <div data-reveal>
                <SectionHeading
                  eyebrow="Présentation"
                  title={
                    service.title
                  }
                  description={
                    service.intro
                  }
                />
              </div>

              <div
                data-reveal
                className="
                  mt-10
                  rounded-[28px]
                  border
                  border-mtts-navy-950/[0.07]
                  bg-mtts-ice-50
                  p-7
                  sm:p-8
                "
              >
                <h3
                  className="
                    text-xl
                    font-semibold
                    text-mtts-navy-950
                  "
                >
                  Ce que MTTS peut
                  prendre en charge
                </h3>

                <ul
                  className="
                    mt-7
                    grid
                    gap-4
                    sm:grid-cols-2
                  "
                >
                  {service.benefits.map(
                    (
                      benefit
                    ) => (
                      <li
                        key={
                          benefit
                        }
                        className="
                          flex
                          items-start
                          gap-3
                          text-sm
                          leading-6
                          text-mtts-slate-600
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
                            bg-mtts-blue-500
                            text-white
                          "
                        >
                          <Check
                            size={
                              13
                            }
                          />
                        </span>

                        {benefit}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div
                data-reveal
                className="
                  mt-16
                "
              >
                <SectionHeading
                  eyebrow="Déroulement"
                  title="Comment se déroule l'opération ?"
                  description="Le déroulement exact dépend de la nature de la marchandise, de son origine, de sa destination et des formalités nécessaires."
                />
              </div>

              <div
                className="
                  mt-10
                  grid
                  gap-4
                  sm:grid-cols-2
                "
              >
                {service.steps.map(
                  (step) => (
                    <article
                      data-reveal
                      key={
                        step.number
                      }
                      className="
                        rounded-[24px]
                        border
                        border-mtts-navy-950/[0.07]
                        bg-white
                        p-6
                      "
                    >
                      <div
                        className="
                          font-display
                          text-xs
                          font-bold
                          tracking-[0.15em]
                          text-mtts-blue-500
                        "
                      >
                        {
                          step.number
                        }
                      </div>

                      <h3
                        className="
                          mt-8
                          text-lg
                          font-semibold
                          text-mtts-navy-950
                        "
                      >
                        {
                          step.title
                        }
                      </h3>

                      <p
                        className="
                          mt-3
                          text-sm
                          leading-7
                          text-mtts-slate-600
                        "
                      >
                        {
                          step.description
                        }
                      </p>
                    </article>
                  )
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        className="
          bg-mtts-ice-50
          py-20
          md:py-24
        "
      >
        <Container>
          <div
            data-reveal
            className="
              flex
              flex-col
              gap-8
              rounded-[32px]
              bg-mtts-navy-950
              p-8
              text-white
              sm:p-10
              lg:flex-row
              lg:items-center
              lg:justify-between
              lg:p-14
            "
          >
            <div
              className="
                max-w-3xl
              "
            >
              <p
                className="
                  mtts-eyebrow
                  text-mtts-blue-300
                "
              >
                Parlons de votre
                opération
              </p>

              <h2
                className="
                  mt-5
                  font-display
                  text-3xl
                  font-semibold
                  tracking-[-0.04em]
                  text-white
                  md:text-4xl
                "
              >
                Besoin d'une solution
                de {service.title.toLowerCase()} ?
              </h2>
            </div>

            <Button
              to="/contact"
              variant="light"
              size="lg"
            >
              Contacter MTTS
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default ServiceDetailsPage;