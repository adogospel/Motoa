import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  NavLink,
  useLocation,
} from "react-router";

import {
  Menu,
} from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import Logo from "@/components/common/Logo";

import MobileMenu from "@/components/layout/MobileMenu";

import {
  navigation,
} from "@/data/navigation";

import {
  cn,
} from "@/lib/utils";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

const Header = () => {
  const headerRef =
    useRef(null);

  const location =
    useLocation();

    const routesWithDarkHero = [
  "/",
  "/a-propos",
  "/services",
  "/notre-reseau",
  "/contact",
];

const hasDarkHero =
  routesWithDarkHero.includes(
    location.pathname
  ) ||
  location.pathname.startsWith(
    "/services/"
  );

  const [scrolled, setScrolled] =
    useState(false);

  const [
    mobileMenuOpen,
    setMobileMenuOpen,
  ] = useState(false);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-header-inner]",
        {
          y: -24,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          delay: 0.1,
          ease: "power3.out",
        }
      );
    },
    {
      scope: headerRef,
    }
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(
        window.scrollY > 30
      );
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    if (mobileMenuOpen) {
      document.body.style.overflow =
        "hidden";
    } else {
      document.body.style.overflow =
        "";
    }

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [mobileMenuOpen]);

  const lightMode =
  hasDarkHero &&
  !scrolled;

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          `
            fixed
            left-0
            right-0
            top-0
            z-[80]
            border-b
            transition-all
            duration-500
          `,
          scrolled
            ? `
                border-mtts-navy-950/5
                bg-white/95
                shadow-[0_10px_40px_rgba(5,16,98,0.07)]
                backdrop-blur-xl
              `
            : `
                border-white/10
                bg-transparent
              `
        )}
      >
        <Container
          data-header-inner
          className="
            flex
            h-[78px]
            items-center
            justify-between
            lg:h-[88px]
          "
        >
          <Logo
            variant={
              lightMode
                ? "white"
                : "color"
            }
            size="md"
          />

          <nav
            className="
              hidden
              lg:block
            "
          >
            <ul
              className="
                flex
                items-center
                gap-1
              "
            >
              {navigation.map(
                (item) => (
                  <li key={item.id}>
                    <NavLink
                      to={item.href}
                      end={
                        item.href === "/"
                      }
                      className={({
                        isActive,
                      }) =>
                        cn(
                          `
                            relative
                            block
                            rounded-full
                            px-4
                            py-2.5
                            text-[13px]
                            font-bold
                            transition-colors
                            duration-300
                          `,
                          lightMode
                            ? `
                                text-white/75
                                hover:text-white
                              `
                            : `
                                text-mtts-slate-600
                                hover:text-mtts-navy-950
                              `,
                          isActive &&
                            (lightMode
                              ? `
                                  bg-white/10
                                  text-white
                                `
                              : `
                                  bg-mtts-navy-950/[0.05]
                                  text-mtts-navy-950
                                `)
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div
            className="
              flex
              items-center
              gap-3
            "
          >
            <Button
              to="/contact"
              variant={
                lightMode
                  ? "light"
                  : "primary"
              }
              size="sm"
              className="
                hidden
                lg:inline-flex
              "
            >
              Demander un devis
            </Button>

            <button
              type="button"
              aria-label="Ouvrir le menu"
              aria-expanded={
                mobileMenuOpen
              }
              onClick={() =>
                setMobileMenuOpen(
                  true
                )
              }
              className={cn(
                `
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  transition-all
                  duration-300
                  lg:hidden
                `,
                lightMode
                  ? `
                      border-white/20
                      bg-white/5
                      text-white
                    `
                  : `
                      border-mtts-navy-950/10
                      bg-mtts-ice-50
                      text-mtts-navy-950
                    `
              )}
            >
              <Menu size={21} />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() =>
          setMobileMenuOpen(false)
        }
      />
    </>
  );
};

export default Header;