import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  Link,
} from "react-router";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import Logo from "@/components/common/Logo";

import {
  navigation,
} from "@/data/navigation";

import {
  services,
} from "@/data/services";

import {
  offices,
  logisticsNetwork,
} from "@/data/locations";

import {
  siteConfig,
} from "@/config/site.config";

import {
  formatPhoneForHref,
} from "@/lib/utils";

const Footer = () => {
  const year =
    new Date().getFullYear();

  const headOffice =
    offices.find(
      (office) =>
        office.id === "douala"
    );

  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-mtts-navy-950
        text-white
      "
    >
      <div
        className="
          pointer-events-none
          absolute
          -right-40
          top-0
          h-[500px]
          w-[500px]
          rounded-full
          bg-mtts-blue-500/10
          blur-[120px]
        "
      />

      <div
        className="
          border-b
          border-white/10
        "
      >
        <Container
          className="
            grid
            gap-8
            py-14
            md:grid-cols-[1fr_auto]
            md:items-center
            md:py-18
          "
        >
          <div>
            <span
              className="
                mtts-eyebrow
                text-mtts-blue-300
              "
            >
              Un projet logistique ?
            </span>

            <h2
              className="
                mt-4
                max-w-3xl
                font-display
                text-3xl
                font-semibold
                tracking-[-0.04em]
                text-white
                md:text-4xl
                lg:text-5xl
              "
            >
              Parlons de votre prochaine
              opération.
            </h2>
          </div>

          <Button
            to="/contact"
            variant="light"
            size="lg"
          >
            Demander un devis
          </Button>
        </Container>
      </div>

      <Container
        className="
          relative
          z-10
          grid
          gap-12
          py-16
          sm:grid-cols-2
          lg:grid-cols-[1.35fr_.7fr_.9fr_1.15fr]
          lg:gap-10
          lg:py-20
        "
      >
        <div>
          <Logo
            variant="white"
            size="lg"
          />

          <p
            className="
              mt-6
              max-w-sm
              text-sm
              leading-7
              text-white/55
            "
          >
            MOTOA Transport Transit et
            Services accompagne vos
            marchandises dans les
            opérations de dédouanement,
            transit et transport au
            Cameroun et en Afrique
            Centrale.
          </p>

          <div
            className="
              mt-7
              font-display
              text-sm
              font-semibold
              text-mtts-blue-300
            "
          >
            Efficacité. Rapidité.
            Performance.
          </div>
        </div>

        <div>
          <FooterTitle>
            Navigation
          </FooterTitle>

          <ul
            className="
              mt-6
              space-y-4
            "
          >
            {navigation.map(
              (item) => (
                <li key={item.id}>
                  <Link
                    to={item.href}
                    className="
                      group
                      inline-flex
                      items-center
                      gap-2
                      text-sm
                      text-white/55
                      transition-colors
                      hover:text-white
                    "
                  >
                    {item.label}

                    <ArrowUpRight
                      size={13}
                      className="
                        opacity-0
                        transition-all
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        group-hover:opacity-100
                      "
                    />
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <FooterTitle>
            Nos services
          </FooterTitle>

          <ul
            className="
              mt-6
              space-y-4
            "
          >
            {services
              .slice(0, 6)
              .map((service) => (
                <li
                  key={service.id}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="
                      text-sm
                      text-white/55
                      transition-colors
                      hover:text-white
                    "
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <FooterTitle>
            Nous contacter
          </FooterTitle>

          <div
            className="
              mt-6
              space-y-5
            "
          >
            {headOffice?.address && (
              <FooterContact
                icon={MapPin}
              >
                {headOffice.address}
              </FooterContact>
            )}

            <FooterContact
              icon={Mail}
              href={`mailto:${siteConfig.email}`}
            >
              {siteConfig.email}
            </FooterContact>

            {siteConfig.phones.headOffice
              .slice(0, 2)
              .map((phone) => (
                <FooterContact
                  key={phone}
                  icon={Phone}
                  href={`tel:${formatPhoneForHref(
                    phone
                  )}`}
                >
                  {phone}
                </FooterContact>
              ))}
          </div>
        </div>
      </Container>

      <Container>
        <div
          className="
            flex
            flex-col
            gap-6
            border-t
            border-white/10
            py-8
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          <div
            className="
              flex
              flex-wrap
              gap-2
            "
          >
            {logisticsNetwork.map(
              (location) => (
                <span
                  key={location.id}
                  className="
                    rounded-full
                    border
                    border-white/10
                    bg-white/[0.03]
                    px-3
                    py-1.5
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.12em]
                    text-white/45
                  "
                >
                  {location.name}
                </span>
              )
            )}
          </div>

          <p
            className="
              text-xs
              leading-6
              text-white/35
            "
          >
            © {year} MTTS — MOTOA
            Transport Transit et
            Services. Tous droits
            réservés.
          </p>
        </div>
      </Container>
    </footer>
  );
};

const FooterTitle = ({
  children,
}) => (
  <h3
    className="
      font-body
      text-xs
      font-extrabold
      uppercase
      tracking-[0.15em]
      text-white
    "
  >
    {children}
  </h3>
);

const FooterContact = ({
  icon: Icon,
  href,
  children,
}) => {
  const content = (
    <>
      <span
        className="
          mt-0.5
          flex
          h-8
          w-8
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-white/[0.06]
          text-mtts-blue-300
        "
      >
        <Icon size={15} />
      </span>

      <span>{children}</span>
    </>
  );

  const classes = `
    flex
    max-w-xs
    items-start
    gap-3
    text-sm
    leading-6
    text-white/55
    transition-colors
  `;

  if (href) {
    return (
      <a
        href={href}
        className={`${classes} hover:text-white`}
      >
        {content}
      </a>
    );
  }

  return (
    <div className={classes}>
      {content}
    </div>
  );
};

export default Footer;