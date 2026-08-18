import {
  useRef,
} from "react";

import {
  Building2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import Container from "@/components/common/Container";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import ContactForm from "@/components/forms/ContactForm";

import {
  offices,
} from "@/data/locations";

import {
  siteConfig,
} from "@/config/site.config";

import {
  formatPhoneForHref,
} from "@/lib/utils";

import useGsapReveal from "@/hooks/useGsapReveal";
import usePageTitle from "@/hooks/usePageTitle";

const ContactPage = () => {
  const pageRef =
    useRef(null);

  usePageTitle(
    "Contact & devis"
  );

  useGsapReveal(
    pageRef,
    {
      y: 40,
      duration: 0.85,
    }
  );

  const mainPhone =
    siteConfig.phones
      .headOffice[0];

  return (
    <main
      ref={pageRef}
      className="
        overflow-hidden
        bg-white
      "
    >
      <PageHeader
        eyebrow="Contact & devis"
        title="Confiez-nous votre prochaine opération."
        description="Présentez-nous votre besoin en transport, transit ou dédouanement et contactez directement l'équipe MTTS."
      />

      <section
        className="
          mtts-section
          bg-mtts-ice-50
        "
      >
        <Container>
          <div
            className="
              grid
              gap-8
              lg:grid-cols-[0.72fr_1.28fr]
              lg:gap-12
            "
          >
            <div
              data-reveal
              className="
                lg:sticky
                lg:top-28
                lg:self-start
              "
            >
              <SectionHeading
                eyebrow="Nous contacter"
                title="Parlons de votre marchandise."
                description="Nos équipes sont disponibles pour étudier votre besoin et vous orienter vers la solution adaptée."
              />

              <div
                className="
                  mt-9
                  space-y-3
                "
              >
                <ContactItem
                  icon={Phone}
                  label="Téléphone"
                  value={
                    mainPhone
                  }
                  href={`tel:${formatPhoneForHref(
                    mainPhone
                  )}`}
                />

                <ContactItem
                  icon={Mail}
                  label="Email"
                  value={
                    siteConfig.email
                  }
                  href={`mailto:${siteConfig.email}`}
                />

                <ContactItem
                  icon={MapPin}
                  label="Direction générale"
                  value={
                    siteConfig
                      .address
                      .headOffice
                  }
                />
              </div>

              <div
                className="
                  mt-8
                  rounded-[24px]
                  bg-mtts-navy-950
                  p-6
                  text-white
                "
              >
                <p
                  className="
                    text-[10px]
                    font-extrabold
                    uppercase
                    tracking-[0.15em]
                    text-mtts-blue-300
                  "
                >
                  MTTS
                </p>

                <p
                  className="
                    mt-4
                    font-display
                    text-xl
                    font-semibold
                    leading-7
                  "
                >
                  Efficacité.
                  Rapidité.
                  Performance.
                </p>
              </div>
            </div>

            <div data-reveal>
              <ContactForm />
            </div>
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
              eyebrow="Nos implantations"
              title="Retrouvez les points de contact MTTS."
              description="Direction générale, agence et filiale : contactez l'implantation correspondant à votre opération."
            />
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
              (office) => (
                <article
                  data-reveal
                  key={
                    office.id
                  }
                  className="
                    rounded-[28px]
                    border
                    border-mtts-navy-950/[0.07]
                    bg-mtts-ice-50
                    p-7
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
                    <Building2
                      size={21}
                    />
                  </div>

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
                      text-2xl
                      font-semibold
                    "
                  >
                    {office.city ||
                      office.country}
                  </h3>

                  {office.address && (
                    <p
                      className="
                        mt-4
                        text-sm
                        leading-6
                        text-mtts-slate-600
                      "
                    >
                      {
                        office.address
                      }
                    </p>
                  )}

                  <div
                    className="
                      mt-7
                      space-y-3
                      border-t
                      border-mtts-navy-950/[0.07]
                      pt-6
                    "
                  >
                    {office.phones.map(
                      (phone) => (
                        <a
                          key={
                            phone
                          }
                          href={`tel:${formatPhoneForHref(
                            phone
                          )}`}
                          className="
                            flex
                            items-center
                            gap-3
                            text-sm
                            text-mtts-slate-600
                            transition-colors
                            hover:text-mtts-navy-950
                          "
                        >
                          <Phone
                            size={
                              16
                            }
                            className="
                              text-mtts-blue-500
                            "
                          />

                          {phone}
                        </a>
                      )
                    )}

                    {office.email && (
                      <a
                        href={`mailto:${office.email}`}
                        className="
                          flex
                          items-center
                          gap-3
                          text-sm
                          text-mtts-slate-600
                          transition-colors
                          hover:text-mtts-navy-950
                        "
                      >
                        <Mail
                          size={
                            16
                          }
                          className="
                            text-mtts-blue-500
                          "
                        />

                        {
                          office.email
                        }
                      </a>
                    )}
                  </div>
                </article>
              )
            )}
          </div>
        </Container>
      </section>
    </main>
  );
};

const ContactItem = ({
  icon: Icon,
  label,
  value,
  href,
}) => {
  const content = (
    <>
      <div
        className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-2xl
          bg-mtts-blue-500/10
          text-mtts-blue-600
        "
      >
        <Icon
          size={19}
        />
      </div>

      <div>
        <p
          className="
            text-[10px]
            font-extrabold
            uppercase
            tracking-[0.12em]
            text-mtts-slate-400
          "
        >
          {label}
        </p>

        <p
          className="
            mt-1
            text-sm
            font-bold
            leading-6
            text-mtts-navy-950
          "
        >
          {value}
        </p>
      </div>
    </>
  );

  const classes = `
    flex
    items-center
    gap-4
    rounded-[20px]
    border
    border-mtts-navy-950/[0.07]
    bg-white
    p-4
    transition-all
    duration-300
  `;

  if (href) {
    return (
      <a
        href={href}
        className={`${classes} hover:border-mtts-blue-500/25 hover:shadow-soft`}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      className={
        classes
      }
    >
      {content}
    </div>
  );
};

export default ContactPage;