import {
  useRef,
} from "react";

import {
  NavLink,
} from "react-router";

import {
  ArrowUpRight,
  Mail,
  Phone,
  X,
} from "lucide-react";

import Logo from "@/components/common/Logo";

import {
  navigation,
} from "@/data/navigation";

import {
  siteConfig,
} from "@/config/site.config";

import {
  formatPhoneForHref,
} from "@/lib/utils";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

const MobileMenu = ({
  isOpen,
  onClose,
}) => {
  const rootRef =
    useRef(null);

  useGSAP(
    () => {
      const root =
        rootRef.current;

      if (!root) return;

      const panel =
        root.querySelector(
          "[data-mobile-panel]"
        );

      const items =
        root.querySelectorAll(
          "[data-mobile-item]"
        );

      if (isOpen) {
        gsap.set(root, {
          visibility: "visible",
        });

        const timeline =
          gsap.timeline();

        timeline
          .to(
            root,
            {
              autoAlpha: 1,
              duration: 0.25,
              ease: "power2.out",
            }
          )

          .fromTo(
            panel,
            {
              xPercent: 100,
            },
            {
              xPercent: 0,
              duration: 0.7,
              ease: "power4.out",
            },
            0
          )

          .fromTo(
            items,
            {
              y: 28,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
            },
            0.22
          );

        return;
      }

      gsap.to(panel, {
        xPercent: 100,
        duration: 0.45,
        ease: "power3.inOut",
      });

      gsap.to(root, {
        autoAlpha: 0,
        duration: 0.3,
        delay: 0.12,

        onComplete: () => {
          gsap.set(root, {
            visibility: "hidden",
          });
        },
      });
    },
    {
      scope: rootRef,
      dependencies: [isOpen],
      revertOnUpdate: false,
    }
  );

  const mainPhone =
    siteConfig.phones.headOffice[0];

  return (
    <div
      ref={rootRef}
      aria-hidden={!isOpen}
      className="
        invisible
        fixed
        inset-0
        z-[100]
        bg-black/45
        opacity-0
        backdrop-blur-sm
        lg:hidden
      "
    >
      <button
        type="button"
        aria-label="Fermer le menu"
        tabIndex={isOpen ? 0 : -1}
        className="
          absolute
          inset-0
          h-full
          w-full
          cursor-default
        "
        onClick={onClose}
      />

      <div
        data-mobile-panel
        className="
          absolute
          bottom-0
          right-0
          top-0
          flex
          w-[min(92vw,460px)]
          translate-x-full
          flex-col
          overflow-y-auto
          bg-mtts-navy-950
          px-6
          pb-8
          pt-5
          text-white
          shadow-2xl
          sm:px-8
        "
      >
        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          <Logo
            variant="white"
            size="md"
          />

          <button
            type="button"
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            aria-label="Fermer le menu"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-white/15
              bg-white/5
              text-white
              transition-colors
              hover:bg-white/10
            "
          >
            <X size={21} />
          </button>
        </div>

        <div
          className="
            mt-16
            flex
            flex-1
            flex-col
          "
        >
          <span
            data-mobile-item
            className="
              mtts-eyebrow
              mb-7
              text-mtts-blue-300
            "
          >
            Navigation
          </span>

          <nav>
            <ul
              className="
                divide-y
                divide-white/10
              "
            >
              {navigation.map(
                (item, index) => (
                  <li
                    key={item.id}
                    data-mobile-item
                  >
                    <NavLink
                      to={item.href}
                      end={
                        item.href === "/"
                      }
                      tabIndex={
                        isOpen ? 0 : -1
                      }
                      onClick={onClose}
                      className={({
                        isActive,
                      }) => `
                        group
                        flex
                        items-center
                        justify-between
                        py-5
                        font-display
                        text-xl
                        font-semibold
                        transition-colors
                        ${
                          isActive
                            ? "text-mtts-blue-300"
                            : "text-white"
                        }
                      `}
                    >
                      <span
                        className="
                          flex
                          items-center
                          gap-4
                        "
                      >
                        <span
                          className="
                            text-[10px]
                            font-bold
                            tracking-widest
                            text-white/35
                          "
                        >
                          {String(
                            index + 1
                          ).padStart(
                            2,
                            "0"
                          )}
                        </span>

                        {item.label}
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="
                          text-white/35
                          transition-transform
                          duration-300
                          group-hover:-translate-y-1
                          group-hover:translate-x-1
                        "
                      />
                    </NavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div
            data-mobile-item
            className="
              mt-auto
              pt-12
            "
          >
            <div
              className="
                border-t
                border-white/10
                pt-7
              "
            >
              <a
                href={`tel:${formatPhoneForHref(
                  mainPhone
                )}`}
                tabIndex={
                  isOpen ? 0 : -1
                }
                className="
                  flex
                  items-center
                  gap-3
                  text-sm
                  text-white/70
                  transition-colors
                  hover:text-white
                "
              >
                <Phone
                  size={17}
                  className="
                    text-mtts-blue-300
                  "
                />

                {mainPhone}
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                tabIndex={
                  isOpen ? 0 : -1
                }
                className="
                  mt-4
                  flex
                  items-center
                  gap-3
                  text-sm
                  text-white/70
                  transition-colors
                  hover:text-white
                "
              >
                <Mail
                  size={17}
                  className="
                    text-mtts-blue-300
                  "
                />

                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;