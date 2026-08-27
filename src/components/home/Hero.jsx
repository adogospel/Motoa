import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ArrowDown,
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

import {
  company,
} from "@/data/company";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";


const distinctions = [
  {
    id: 1,
    image:
      "/images/home/distinction-douanes-2026.webp",
    alt:
      "Distinction décernée à Motoa Transport Transit et Services lors de la Soirée des Partenaires de la Douane 2026",
    eyebrow:
      "Douanes camerounaises • 2026",
    title:
      "2e Prix de la plus grande contribution",
  },
  {
    id: 2,
    image:
      "/images/home/distinction-matrix.webp",
    alt:
      "Parchemin de reconnaissance décerné à MOTOA SARL par Matrix Télécoms",
    eyebrow:
      "Matrix Télécoms",
    title:
      "Parchemin de reconnaissance",
  },
];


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
              "[data-hero-carousel]",
              {
                x: 42,
                autoAlpha: 0,
              },
              {
                x: 0,
                autoAlpha: 1,
                duration: 0.9,
              },
              0.72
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
              "[data-hero-carousel]",
              "[data-hero-content]",
            ],
            {
              autoAlpha: 1,
              x: 0,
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
      {/* ===========================
          BACKGROUND
      =========================== */}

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

      {/* Overlay principal */}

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

      {/* Overlay vertical */}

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

      {/* Halo */}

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

      {/* ===========================
          CONTENT
      =========================== */}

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
            items-center
            gap-12

            lg:grid-cols-[minmax(0,1fr)_360px]
            lg:gap-10

            xl:grid-cols-[minmax(0,1fr)_430px]
            xl:gap-16

            2xl:grid-cols-[minmax(0,1fr)_460px]
            2xl:gap-20
          "
        >
          {/* ===========================
              LEFT
          =========================== */}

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

            {/* ===========================
                TITLE
            =========================== */}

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

            {/* ===========================
                DESCRIPTION
            =========================== */}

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

            {/* ===========================
                ACTIONS
            =========================== */}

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

          {/* ===========================
              DISTINCTIONS CAROUSEL
          =========================== */}

          <DistinctionsCarousel />
        </div>

        {/* ===========================
            BOTTOM BAR
        =========================== */}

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
            <span>
              Douala
            </span>

            <span>
              Kribi
            </span>

            <span>
              Tchad
            </span>

            <span>
              RCA
            </span>

            <span>
              Gabon
            </span>

            <span>
              CEMAC
            </span>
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


/* =========================================================
   DISTINCTIONS CAROUSEL
========================================================= */

const DistinctionsCarousel = () => {
  const [
    selectedIndex,
    setSelectedIndex,
  ] = useState(0);

  /*
   * playOnInit est volontairement désactivé.
   * On démarre l'autoplay ensuite afin de
   * respecter prefers-reduced-motion.
   */
  const [
    autoplayPlugin,
  ] = useState(() =>
    Autoplay({
      delay: 5200,
      playOnInit: false,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
    })
  );

  const [
    emblaRef,
    emblaApi,
  ] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
      dragFree: false,
    },
    [
      autoplayPlugin,
    ]
  );

  /*
   * ===========================
   * SELECTED SLIDE
   * ===========================
   */

  const onSelect =
    useCallback(() => {
      if (!emblaApi) {
        return;
      }

      setSelectedIndex(
        emblaApi.selectedScrollSnap()
      );
    }, [
      emblaApi,
    ]);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    onSelect();

    emblaApi.on(
      "select",
      onSelect
    );

    emblaApi.on(
      "reInit",
      onSelect
    );

    const motionQuery =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

    const syncAutoplay =
      () => {
        const autoplay =
          emblaApi.plugins()
            .autoplay;

        if (!autoplay) {
          return;
        }

        if (
          motionQuery.matches
        ) {
          autoplay.stop();

          return;
        }

        autoplay.play();
      };

    syncAutoplay();

    motionQuery.addEventListener?.(
      "change",
      syncAutoplay
    );

    return () => {
      emblaApi.off(
        "select",
        onSelect
      );

      emblaApi.off(
        "reInit",
        onSelect
      );

      motionQuery.removeEventListener?.(
        "change",
        syncAutoplay
      );

      emblaApi.plugins()
        .autoplay
        ?.stop();
    };
  }, [
    emblaApi,
    onSelect,
  ]);

  /*
   * ===========================
   * CONTROLS
   * ===========================
   */

  const restartAutoplay =
    useCallback(() => {
      emblaApi
        ?.plugins()
        .autoplay
        ?.reset();
    }, [
      emblaApi,
    ]);

  const scrollPrev =
    useCallback(() => {
      if (!emblaApi) {
        return;
      }

      emblaApi.scrollPrev();

      restartAutoplay();
    }, [
      emblaApi,
      restartAutoplay,
    ]);

  const scrollNext =
    useCallback(() => {
      if (!emblaApi) {
        return;
      }

      emblaApi.scrollNext();

      restartAutoplay();
    }, [
      emblaApi,
      restartAutoplay,
    ]);

  const scrollTo =
    useCallback(
      (index) => {
        if (!emblaApi) {
          return;
        }

        emblaApi.scrollTo(
          index
        );

        restartAutoplay();
      },
      [
        emblaApi,
        restartAutoplay,
      ]
    );

  return (
    <div
      data-hero-carousel
      className="
        mx-auto
        w-full
        max-w-[620px]

        lg:mx-0
        lg:max-w-none
      "
    >
      {/* ===========================
          CAROUSEL HEADER
      =========================== */}

      <div
        className="
          mb-4
          flex
          items-end
          justify-between
          gap-4
        "
      >
        <div>
          <div
            className="
              flex
              items-center
              gap-2
              text-mtts-blue-300
            "
          >
            <Award
              size={16}
              strokeWidth={1.8}
            />

            <span
              className="
                text-[9px]
                font-extrabold
                uppercase
                tracking-[0.2em]

                sm:text-[10px]
              "
            >
              Distinctions
            </span>
          </div>

          <p
            className="
              mt-2
              max-w-[250px]
              font-display
              text-lg
              font-semibold
              leading-tight
              text-white

              xl:text-xl
            "
          >
            Reconnaissance &
            excellence
          </p>
        </div>

        {/* Navigation */}

        <div
          className="
            flex
            items-center
            gap-2
          "
        >
          <button
            type="button"
            onClick={
              scrollPrev
            }
            aria-label="Distinction précédente"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-white/15
              bg-white/[0.07]
              text-white
              backdrop-blur-xl
              transition-all
              duration-300

              hover:border-white/30
              hover:bg-white/15
            "
          >
            <ChevronLeft
              size={18}
            />
          </button>

          <button
            type="button"
            onClick={
              scrollNext
            }
            aria-label="Distinction suivante"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-white/15
              bg-white/[0.07]
              text-white
              backdrop-blur-xl
              transition-all
              duration-300

              hover:border-white/30
              hover:bg-white/15
            "
          >
            <ChevronRight
              size={18}
            />
          </button>
        </div>
      </div>

      {/* ===========================
          PREMIUM GLASS FRAME
      =========================== */}

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Distinctions et reconnaissances de MOTOA"
        className="
          relative
          rounded-[30px]
          border
          border-white/15
          bg-white/[0.08]
          p-2
          shadow-[0_24px_80px_rgba(0,0,0,0.28)]
          backdrop-blur-xl

          sm:p-2.5
        "
      >
        {/* subtle glow */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -inset-px
            -z-10
            rounded-[30px]
            bg-gradient-to-br
            from-white/15
            via-transparent
            to-mtts-blue-500/20
            opacity-70
          "
        />

        {/* ===========================
            EMBLA VIEWPORT
        =========================== */}

        <div
          ref={emblaRef}
          className="
            cursor-grab
            overflow-hidden
            rounded-[23px]
            active:cursor-grabbing
          "
        >
          <div
            className="
              flex
              touch-pan-y
            "
          >
            {distinctions.map(
              (
                distinction,
                index
              ) => (
                <article
                  key={
                    distinction.id
                  }
                  className="
                    min-w-0
                    flex-[0_0_100%]
                    select-none
                  "
                  aria-label={`Distinction ${
                    index + 1
                  } sur ${
                    distinctions.length
                  }`}
                >
                  <div
                    className="
                      overflow-hidden
                      rounded-[22px]
                      bg-white
                    "
                  >
                    {/* ===========================
                        DOCUMENT
                    =========================== */}

                    <div
                      className="
                        relative
                        aspect-[2048/1447]
                        overflow-hidden
                        bg-white
                      "
                    >
                      <img
                        src={
                          distinction.image
                        }
                        alt={
                          distinction.alt
                        }
                        loading={
                          index ===
                          0
                            ? "eager"
                            : "lazy"
                        }
                        decoding="async"
                        className="
                          h-full
                          w-full
                          object-cover
                        "
                      />

                      {/* Very subtle document shine */}

                      <div
                        aria-hidden="true"
                        className="
                          pointer-events-none
                          absolute
                          inset-0
                          bg-gradient-to-tr
                          from-transparent
                          via-white/[0.03]
                          to-white/[0.12]
                        "
                      />
                    </div>

                    {/* ===========================
                        DOCUMENT INFO
                    =========================== */}

                    <div
                      className="
                        border-t
                        border-mtts-navy-950/[0.06]
                        bg-white
                        px-4
                        py-4

                        sm:px-5
                      "
                    >
                      <p
                        className="
                          text-[8px]
                          font-extrabold
                          uppercase
                          tracking-[0.16em]
                          text-mtts-blue-600

                          sm:text-[9px]
                        "
                      >
                        {
                          distinction.eyebrow
                        }
                      </p>

                      <p
                        className="
                          mt-1.5
                          font-display
                          text-[14px]
                          font-bold
                          leading-5
                          text-mtts-navy-950

                          sm:text-[15px]
                        "
                      >
                        {
                          distinction.title
                        }
                      </p>
                    </div>
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </div>

      {/* ===========================
          PAGINATION
      =========================== */}

      <div
        className="
          mt-4
          flex
          items-center
          justify-between
          gap-4
        "
      >
        <div
          className="
            flex
            items-center
            gap-2
          "
        >
          {distinctions.map(
            (
              distinction,
              index
            ) => {
              const active =
                index ===
                selectedIndex;

              return (
                <button
                  key={
                    distinction.id
                  }
                  type="button"
                  onClick={() =>
                    scrollTo(
                      index
                    )
                  }
                  aria-label={`Voir la distinction ${
                    index + 1
                  }`}
                  aria-current={
                    active
                      ? "true"
                      : undefined
                  }
                  className={`
                    h-1.5
                    rounded-full
                    transition-all
                    duration-500

                    ${
                      active
                        ? `
                            w-8
                            bg-mtts-blue-300
                          `
                        : `
                            w-2.5
                            bg-white/25
                            hover:bg-white/45
                          `
                    }
                  `}
                />
              );
            }
          )}
        </div>

        <span
          className="
            font-display
            text-[10px]
            font-bold
            tracking-[0.16em]
            text-white/45
          "
        >
          {String(
            selectedIndex + 1
          ).padStart(
            2,
            "0"
          )}

          <span
            className="
              mx-1.5
              text-white/20
            "
          >
            /
          </span>

          {String(
            distinctions.length
          ).padStart(
            2,
            "0"
          )}
        </span>
      </div>
    </div>
  );
};


export default Hero;