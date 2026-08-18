import {
  useRef,
} from "react";

import {
  BadgeCheck,
  Globe2,
  Route,
  ShieldCheck,
  Truck,
} from "lucide-react";

import Container from "@/components/common/Container";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";

import useGsapReveal from "@/hooks/useGsapReveal";
import usePageTitle from "@/hooks/usePageTitle";

import {
  company,
} from "@/data/company";

const commitments = [
  {
    icon: BadgeCheck,

    title:
      "Expertise douanière",

    description:
      "Une activité tournée vers la prise en charge des opérations douanières et de transit.",
  },

  {
    icon: Route,

    title:
      "Vision de bout en bout",

    description:
      "MTTS accompagne l'opération depuis les formalités jusqu'à l'acheminement de la marchandise.",
  },

  {
    icon: Truck,

    title:
      "Solution de transport",

    description:
      "Une capacité de transport routier adaptée aux conteneurs et aux flux régionaux.",
  },

  {
    icon: Globe2,

    title:
      "Dimension régionale",

    description:
      "Des solutions pour le Cameroun ainsi que plusieurs destinations de la zone CEMAC.",
  },
];

const AboutPage = () => {
  const pageRef =
    useRef(null);

  usePageTitle(
    "À propos"
  );

  useGsapReveal(
    pageRef,
    {
      y: 42,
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
        eyebrow="L'entreprise"
        title="Une expertise au service de vos flux logistiques."
        description="MOTOA Transport Transit et Services accompagne les entreprises dans leurs opérations de dédouanement, transit et transport au Cameroun et en Afrique Centrale."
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
              lg:grid-cols-[0.95fr_1.05fr]
              lg:gap-20
            "
          >
            <div
              data-reveal
              className="
                relative
                mx-auto
                w-full
                max-w-[620px]
                lg:mx-0
              "
            >
              <div
                className="
                  aspect-[4/5]
                  overflow-hidden
                  rounded-[32px]
                  bg-mtts-ice-100
                  sm:rounded-[40px]
                "
              >
                <img
                  src="/images/home/about-port.jpg"
                  alt="Activités logistiques au port"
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
                  -bottom-6
                  right-3
                  max-w-[260px]
                  rounded-[24px]
                  bg-mtts-navy-950
                  p-6
                  text-white
                  shadow-premium
                  sm:-right-6
                  sm:bottom-10
                "
              >
                <ShieldCheck
                  size={26}
                  className="
                    text-mtts-blue-300
                  "
                />

                <p
                  className="
                    mt-5
                    font-display
                    text-base
                    font-semibold
                    leading-6
                  "
                >
                  Commissionnaire en
                  Douane Agréé
                </p>

                <p
                  className="
                    mt-2
                    text-xs
                    leading-5
                    text-white/50
                  "
                >
                  Transport · Transit ·
                  Douane
                </p>
              </div>
            </div>

            <div>
              <div data-reveal>
                <SectionHeading
                  eyebrow="Qui sommes-nous ?"
                  title="Une entreprise tournée vers la fluidité de vos opérations."
                  description={company.description}
                />
              </div>

              <div
                data-reveal
                className="
                  mt-8
                  rounded-[24px]
                  border
                  border-mtts-blue-500/15
                  bg-mtts-blue-500/[0.05]
                  p-6
                "
              >
                <p
                  className="
                    font-display
                    text-lg
                    font-semibold
                    leading-7
                    text-mtts-navy-950
                  "
                >
                  « Efficacité.
                  Rapidité.
                  Performance. »
                </p>

                <p
                  className="
                    mt-3
                    text-sm
                    leading-7
                    text-mtts-slate-600
                  "
                >
                  Cette promesse guide
                  la manière dont MTTS
                  organise la prise en
                  charge des opérations
                  confiées par ses
                  clients.
                </p>
              </div>

              <div
                data-reveal
                className="
                  mt-9
                  flex
                  flex-wrap
                  gap-3
                "
              >
                {company.keyMarkets.map(
                  (market) => (
                    <span
                      key={market}
                      className="
                        rounded-full
                        border
                        border-mtts-navy-950/[0.08]
                        bg-mtts-ice-50
                        px-4
                        py-2
                        text-xs
                        font-bold
                        text-mtts-slate-600
                      "
                    >
                      {market}
                    </span>
                  )
                )}
              </div>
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
              eyebrow="Notre approche"
              title="Une seule vision pour plusieurs métiers."
              description="Douane, transit et transport font partie d'une même chaîne. Notre approche consiste à coordonner ces étapes pour simplifier l'opération du client."
              align="center"
            />
          </div>

          <div
            className="
              mt-14
              grid
              gap-4
              md:grid-cols-2
              lg:grid-cols-4
            "
          >
            {commitments.map(
              ({
                icon: Icon,
                title,
                description,
              }) => (
                <article
                  data-reveal
                  key={title}
                  className="
                    rounded-[26px]
                    border
                    border-mtts-navy-950/[0.07]
                    bg-white
                    p-7
                    transition-all
                    duration-500
                    hover:-translate-y-1
                    hover:shadow-card
                  "
                >
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-2xl
                      bg-mtts-blue-500/10
                      text-mtts-blue-600
                    "
                  >
                    <Icon
                      size={21}
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3
                    className="
                      mt-8
                      text-lg
                      font-semibold
                      text-mtts-navy-950
                    "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                      mt-3
                      text-sm
                      leading-7
                      text-mtts-slate-600
                    "
                  >
                    {description}
                  </p>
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
            className="
              grid
              items-center
              gap-14
              lg:grid-cols-2
              lg:gap-20
            "
          >
            <div>
              <div data-reveal>
                <SectionHeading
                  eyebrow="Notre terrain"
                  title="Douala et Kribi au cœur de nos opérations."
                  description="MTTS intervient notamment dans les principaux environnements portuaires camerounais et accompagne les marchandises dans leur parcours vers leur destination finale."
                />
              </div>

              <div
                data-reveal
                className="
                  mt-10
                "
              >
                <Button
                  to="/notre-reseau"
                >
                  Découvrir notre réseau
                </Button>
              </div>
            </div>

            <div
              data-reveal
              className="
                aspect-[5/4]
                overflow-hidden
                rounded-[32px]
                bg-mtts-ice-100
              "
            >
              <img
                src="/images/home/hero-port.jpg"
                alt="Terminal logistique"
                loading="lazy"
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
        className="
          bg-mtts-navy-950
          py-20
          text-white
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
              lg:flex-row
              lg:items-center
              lg:justify-between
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
                Votre prochain projet
              </p>

              <h2
                className="
                  mt-5
                  font-display
                  text-3xl
                  font-semibold
                  leading-tight
                  tracking-[-0.04em]
                  text-white
                  md:text-5xl
                "
              >
                Confiez votre opération
                à MTTS.
              </h2>
            </div>

            <Button
              to="/contact"
              variant="light"
              size="lg"
            >
              Demander un devis
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default AboutPage;