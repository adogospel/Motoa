import { useRef } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

import { siteConfig } from "@/config/site.config";

import {
  formatPhoneForHref,
} from "@/lib/utils";

import useGsapReveal from "@/hooks/useGsapReveal";

const CTASection = () => {
  const sectionRef = useRef(null);

  useGsapReveal(sectionRef, {
    y: 40,
    duration: 0.9,
  });

  const mainPhone =
    siteConfig.phones.headOffice[0];

  return (
    <section
      ref={sectionRef}
      className="
        bg-white
        px-3
        py-3
        sm:px-5
        sm:py-5
      "
    >
      <div
        className="
          relative
          isolate
          mx-auto
          min-h-[600px]
          max-w-[1500px]
          overflow-hidden
          rounded-[30px]
          bg-mtts-navy-950
          sm:rounded-[40px]
        "
      >
        <img
          src="/images/home/cta-containers.jpg"
          alt="Conteneurs et infrastructure logistique"
          loading="lazy"
          className="
            absolute
            inset-0
            -z-30
            h-full
            w-full
            object-cover
          "
        />

        <div
          className="
            absolute
            inset-0
            -z-20
            bg-mtts-navy-950/80
          "
        />

        <div
          className="
            absolute
            inset-0
            -z-20
            bg-gradient-to-r
            from-mtts-navy-950
            via-mtts-navy-950/85
            to-mtts-blue-700/35
          "
        />

        <Container
          className="
            flex
            min-h-[600px]
            items-center
            py-20
          "
        >
          <div
            data-reveal
            className="
              max-w-4xl
              text-white
            "
          >
            <div
              className="
                mtts-eyebrow
                flex
                items-center
                gap-3
                text-mtts-blue-300
              "
            >
              <span
                className="
                  h-px
                  w-8
                  bg-mtts-blue-300
                "
              />

              Parlons de votre projet
            </div>

            <h2
              className="
                mt-7
                max-w-4xl
                font-display
                text-[clamp(2.7rem,6vw,5.6rem)]
                font-semibold
                leading-[1]
                tracking-[-0.055em]
                text-white
              "
            >
              Votre prochaine opération
              commence ici.
            </h2>

            <p
              className="
                mt-7
                max-w-2xl
                text-base
                leading-8
                text-white/65
                md:text-lg
              "
            >
              Expliquez-nous votre besoin,
              votre point de départ et votre
              destination. MTTS vous
              accompagne dans la mise en
              place de votre solution de
              transit, dédouanement ou
              transport.
            </p>

            <div
              className="
                mt-10
                flex
                flex-col
                gap-3
                sm:flex-row
                sm:flex-wrap
              "
            >
              <Button
                to="/contact"
                size="lg"
              >
                Demander un devis
              </Button>

              <a
                href={`tel:${formatPhoneForHref(
                  mainPhone
                )}`}
                className="
                  inline-flex
                  min-h-14
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  border
                  border-white/20
                  bg-white/[0.06]
                  px-7
                  text-sm
                  font-bold
                  text-white
                  backdrop-blur-md
                  transition-all
                  hover:border-white/40
                  hover:bg-white/10
                "
              >
                <Phone size={17} />

                {mainPhone}
              </a>
            </div>

            <div
              className="
                mt-12
                flex
                flex-wrap
                gap-x-7
                gap-y-4
                border-t
                border-white/10
                pt-7
              "
            >
              <a
                href={`mailto:${siteConfig.email}`}
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                  text-white/55
                  transition-colors
                  hover:text-white
                "
              >
                <Mail
                  size={16}
                  className="text-mtts-blue-300"
                />

                {siteConfig.email}
              </a>

              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                  text-white/55
                "
              >
                <ArrowUpRight
                  size={16}
                  className="text-mtts-blue-300"
                />

                Douala · Kribi · CEMAC
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default CTASection;