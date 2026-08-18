import {
  useRef,
} from "react";

import {
  ArrowDown,
  BadgeCheck,
  MapPin,
} from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

import {
  company,
} from "@/data/company";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

const Hero = () => {
  const sectionRef =
    useRef(null);

  useGSAP(
    () => {
      const mm =
        gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline =
            gsap.timeline({
              defaults: {
                ease:
                  "power4.out",
              },
            });

          timeline
            .fromTo(
              "[data-hero-bg]",
              {
                scale: 1.08,
                autoAlpha: 0,
              },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 1.4,
              }
            )

            .fromTo(
              "[data-hero-eyebrow]",
              {
                y: 22,
                autoAlpha: 0,
              },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.65,
              },
              0.25
            )

            .fromTo(
              "[data-hero-line]",
              {
                yPercent: 110,
              },
              {
                yPercent: 0,
                duration: 0.95,
                stagger: 0.09,
              },
              0.35
            )

            .fromTo(
              "[data-hero-description]",
              {
                y: 26,
                autoAlpha: 0,
              },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.75,
              },
              0.7
            )

            .fromTo(
              "[data-hero-actions]",
              {
                y: 22,
                autoAlpha: 0,
              },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
              },
              0.85
            )

            .fromTo(
              "[data-hero-meta]",
              {
                y: 18,
                autoAlpha: 0,
              },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.65,
                stagger: 0.08,
              },
              0.95
            );

          gsap.to(
            "[data-hero-bg]",
            {
              yPercent: 8,

              ease: "none",

              scrollTrigger: {
                trigger:
                  sectionRef.current,

                start:
                  "top top",

                end:
                  "bottom top",

                scrub: 1,
              },
            }
          );

          gsap.to(
            "[data-hero-content]",
            {
              y: 45,

              autoAlpha: 0.35,

              ease: "none",

              scrollTrigger: {
                trigger:
                  sectionRef.current,

                start:
                  "35% top",

                end:
                  "bottom top",

                scrub: 1,
              },
            }
          );
        }
      );

      mm.add(
        "(prefers-reduced-motion: reduce)",
        () => {
          gsap.set(
            [
              "[data-hero-bg]",
              "[data-hero-eyebrow]",
              "[data-hero-line]",
              "[data-hero-description]",
              "[data-hero-actions]",
              "[data-hero-meta]",
              "[data-hero-content]",
            ],
            {
              autoAlpha: 1,
              y: 0,
              yPercent: 0,
              scale: 1,
              clearProps:
                "all",
            }
          );
        }
      );

      return () =>
        mm.revert();
    },
    {
      scope:
        sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="
        relative
        isolate
        flex
        min-h-[100svh]
        items-end
        overflow-hidden
        bg-mtts-navy-950
        pb-8
        pt-32
        text-white
        sm:pb-12
        sm:pt-36
        md:pt-40
        lg:items-center
        lg:pb-8
      "
    >
      <div
        data-hero-bg
        className="
          absolute
          -inset-y-[8%]
          inset-x-0
          -z-30
        "
      >
        <img
          src="/images/home/hero-port.jpg"
          alt="Terminal portuaire et opérations logistiques"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="
            h-full
            w-full
            object-cover
            object-center
          "
        />
      </div>

      <div
        className="
          absolute
          inset-0
          -z-20
          bg-gradient-to-r
          from-[#02083f]/95
          via-[#051062]/82
          to-[#051062]/30
        "
      />

      <div
        className="
          absolute
          inset-0
          -z-20
          bg-gradient-to-t
          from-[#02062f]/85
          via-transparent
          to-[#02062f]/40
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-40
          top-1/4
          -z-10
          h-[520px]
          w-[520px]
          rounded-full
          bg-mtts-blue-500/15
          blur-[130px]
        "
      />

      <Container
        data-hero-content
        className="
          relative
          z-10
          w-full
        "
      >
        <div
          className="
            grid
            items-end
            gap-10
            lg:grid-cols-[minmax(0,1fr)_310px]
            lg:gap-14
            xl:grid-cols-[minmax(0,1fr)_340px]
            xl:gap-20
          "
        >
          <div
            className="
              max-w-5xl
            "
          >
            <div
              data-hero-eyebrow
              className="
                mb-6
                inline-flex
                max-w-full
                items-center
                gap-2.5
                rounded-full
                border
                border-white/15
                bg-white/[0.08]
                px-3.5
                py-2.5
                text-[9px]
                font-extrabold
                uppercase
                tracking-[0.14em]
                text-white
                backdrop-blur-md
                sm:gap-3
                sm:px-4
                sm:text-[11px]
              "
            >
              <BadgeCheck
                size={15}
                className="
                  shrink-0
                  text-mtts-blue-300
                "
              />

              Commissionnaire en
              Douane Agréé
            </div>

            <h1
              className="
                max-w-[1000px]
                font-display
                text-[clamp(3.1rem,7.2vw,6.5rem)]
                font-semibold
                leading-[0.94]
                tracking-[-0.06em]
                text-white
              "
            >
              <span
                className="
                  block
                  overflow-hidden
                  pb-[0.1em]
                "
              >
                <span
                  data-hero-line
                  className="
                    block
                    text-white
                  "
                >
                  Transporter.
                </span>
              </span>

              <span
                className="
                  block
                  overflow-hidden
                  pb-[0.1em]
                "
              >
                <span
                  data-hero-line
                  className="
                    block
                    text-white
                  "
                >
                  Dédouaner.
                </span>
              </span>

              <span
                className="
                  block
                  overflow-hidden
                  pb-[0.1em]
                "
              >
                <span
                  data-hero-line
                  className="
                    block
                    text-mtts-blue-300
                  "
                >
                  Acheminer.
                </span>
              </span>
            </h1>

            <p
              data-hero-description
              className="
                mt-6
                max-w-2xl
                text-[14px]
                leading-7
                text-white/75
                sm:text-[15px]
                md:mt-8
                md:text-lg
                md:leading-8
              "
            >
              {
                company.heroDescription
              }
            </p>

            <div
              data-hero-actions
              className="
                mt-8
                flex
                flex-col
                gap-3
                sm:flex-row
                sm:flex-wrap
                md:mt-10
              "
            >
              <Button
                to="/contact"
                size="lg"
                className="
                  w-full
                  sm:w-auto
                "
              >
                Demander un devis
              </Button>

              <Button
                href="#services"
                variant="outlineLight"
                size="lg"
                className="
                  w-full
                  sm:w-auto
                "
              >
                Découvrir nos services
              </Button>
            </div>
          </div>

          <div
            className="
              hidden
              border-l
              border-white/15
              pl-7
              lg:block
            "
          >
            <HeroMeta
              label="Hubs principaux"
              value="Douala & Kribi"
              icon
            />

            <HeroMeta
              label="Couverture"
              value="Cameroun & Zone CEMAC"
            />

            <div
              data-hero-meta
              className="
                mt-7
                border-t
                border-white/10
                pt-7
              "
            >
              <p
                className="
                  text-[10px]
                  font-extrabold
                  uppercase
                  tracking-[0.15em]
                  text-white/45
                "
              >
                Expertise
              </p>

              <p
                className="
                  mt-2
                  text-sm
                  leading-6
                  text-white/70
                "
              >
                Douane, transit et
                transport de
                marchandises.
              </p>
            </div>
          </div>
        </div>

        <div
          className="
            mt-10
            flex
            items-center
            justify-between
            border-t
            border-white/10
            pt-5
            sm:mt-12
            lg:mt-14
          "
        >
          <div
            className="
              flex
              max-w-[85%]
              flex-wrap
              gap-x-4
              gap-y-2
              text-[8px]
              font-extrabold
              uppercase
              tracking-[0.14em]
              text-white/45
              sm:text-[10px]
            "
          >
            <span>Douala</span>
            <span>Kribi</span>
            <span>Tchad</span>
            <span>RCA</span>
            <span>Gabon</span>
            <span>CEMAC</span>
          </div>

          <a
            href="#about"
            aria-label="Découvrir MTTS"
            className="
              hidden
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-full
              border
              border-white/15
              text-white/70
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-white/40
              hover:text-white
              sm:flex
            "
          >
            <ArrowDown
              size={17}
            />
          </a>
        </div>
      </Container>
    </section>
  );
};

const HeroMeta = ({
  label,
  value,
  icon = false,
}) => {
  return (
    <div
      data-hero-meta
      className="
        mt-7
        border-t
        border-white/10
        pt-7
        first:mt-0
        first:border-t-0
        first:pt-0
      "
    >
      <div
        className="
          flex
          items-start
          gap-3
        "
      >
        {icon && (
          <MapPin
            size={18}
            className="
              mt-0.5
              shrink-0
              text-mtts-blue-300
            "
          />
        )}

        <div>
          <p
            className="
              text-[10px]
              font-extrabold
              uppercase
              tracking-[0.15em]
              text-white/45
            "
          >
            {label}
          </p>

          <p
            className="
              mt-2
              font-display
              text-lg
              font-semibold
              text-white
            "
          >
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;