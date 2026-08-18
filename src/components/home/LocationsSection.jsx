import { useRef } from "react";

import {
  ArrowUpRight,
  Building2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

import { offices } from "@/data/locations";

import {
  formatPhoneForHref,
} from "@/lib/utils";

import useGsapReveal from "@/hooks/useGsapReveal";

const LocationsSection = () => {
  const sectionRef = useRef(null);

  useGsapReveal(sectionRef, {
    y: 38,
    duration: 0.8,
  });

  return (
    <section
      ref={sectionRef}
      className="
        mtts-section
        overflow-hidden
        bg-mtts-ice-50
      "
    >
      <Container>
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
          <div
            data-reveal
            className="max-w-4xl"
          >
            <SectionHeading
              eyebrow="Nos implantations"
              title="Des équipes au plus près de vos opérations."
              description="Retrouvez les principaux points de contact de MTTS au Cameroun et dans la sous-région."
            />
          </div>
        </div>

        <div
          className="
            mt-14
            grid
            gap-4
            lg:grid-cols-3
          "
        >
          {offices.map(
            (office, index) => (
              <article
                data-reveal
                key={office.id}
                className={`
                  relative
                  overflow-hidden
                  rounded-[28px]
                  border
                  p-7
                  sm:p-8
                  ${
                    index === 0
                      ? `
                        border-mtts-navy-950
                        bg-mtts-navy-950
                        text-white
                      `
                      : `
                        border-mtts-navy-950/[0.07]
                        bg-white
                        text-mtts-charcoal
                      `
                  }
                `}
              >
                <div
                  className="
                    flex
                    items-start
                    justify-between
                  "
                >
                  <div
                    className={`
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-2xl
                      ${
                        index === 0
                          ? "bg-mtts-blue-500 text-white"
                          : "bg-mtts-blue-500/10 text-mtts-blue-600"
                      }
                    `}
                  >
                    {index === 0 ? (
                      <Building2 size={21} />
                    ) : (
                      <MapPin size={21} />
                    )}
                  </div>

                  <ArrowUpRight
                    size={20}
                    className={
                      index === 0
                        ? "text-white/30"
                        : "text-mtts-slate-300"
                    }
                  />
                </div>

                <p
                  className={`
                    mt-10
                    text-[10px]
                    font-extrabold
                    uppercase
                    tracking-[0.15em]
                    ${
                      index === 0
                        ? "text-mtts-blue-300"
                        : "text-mtts-blue-600"
                    }
                  `}
                >
                  {office.type}
                </p>

                <h3
                  className={`
                    mt-2
                    text-2xl
                    font-semibold
                    ${
                      index === 0
                        ? "text-white"
                        : "text-mtts-navy-950"
                    }
                  `}
                >
                  {office.city || office.country}
                </h3>

                {office.city &&
                  office.country && (
                    <p
                      className={`
                        mt-1
                        text-sm
                        ${
                          index === 0
                            ? "text-white/45"
                            : "text-mtts-slate-500"
                        }
                      `}
                    >
                      {office.country}
                    </p>
                  )}

                <div
                  className={`
                    mt-8
                    border-t
                    pt-6
                    ${
                      index === 0
                        ? "border-white/10"
                        : "border-mtts-navy-950/[0.07]"
                    }
                  `}
                >
                  {office.address && (
                    <div
                      className="
                        flex
                        items-start
                        gap-3
                      "
                    >
                      <MapPin
                        size={16}
                        className="
                          mt-1
                          shrink-0
                          text-mtts-blue-500
                        "
                      />

                      <span
                        className={`
                          text-sm
                          leading-6
                          ${
                            index === 0
                              ? "text-white/60"
                              : "text-mtts-slate-600"
                          }
                        `}
                      >
                        {office.address}
                      </span>
                    </div>
                  )}

                  {office.email && (
                    <a
                      href={`mailto:${office.email}`}
                      className={`
                        flex
                        items-center
                        gap-3
                        text-sm
                        transition-colors
                        ${
                          office.address
                            ? "mt-4"
                            : ""
                        }
                        ${
                          index === 0
                            ? "text-white/60 hover:text-white"
                            : "text-mtts-slate-600 hover:text-mtts-navy-950"
                        }
                      `}
                    >
                      <Mail
                        size={16}
                        className="text-mtts-blue-500"
                      />

                      {office.email}
                    </a>
                  )}

                  <div
                    className="
                      mt-4
                      space-y-3
                    "
                  >
                    {office.phones.map(
                      (phone) => (
                        <a
                          key={phone}
                          href={`tel:${formatPhoneForHref(
                            phone
                          )}`}
                          className={`
                            flex
                            items-center
                            gap-3
                            text-sm
                            transition-colors
                            ${
                              index === 0
                                ? "text-white/60 hover:text-white"
                                : "text-mtts-slate-600 hover:text-mtts-navy-950"
                            }
                          `}
                        >
                          <Phone
                            size={16}
                            className="text-mtts-blue-500"
                          />

                          {phone}
                        </a>
                      )
                    )}
                  </div>
                </div>
              </article>
            )
          )}
        </div>
      </Container>
    </section>
  );
};

export default LocationsSection;