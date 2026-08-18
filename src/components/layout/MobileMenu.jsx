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

      if (!panel) return;

      /*
       * On arrête les éventuelles animations
       * précédentes pour éviter les conflits
       * lorsqu'on ouvre/ferme rapidement.
       */
      gsap.killTweensOf(root);
      gsap.killTweensOf(panel);
      gsap.killTweensOf(items);

      /*
       * ==========================
       * OUVERTURE
       * ==========================
       */
      if (isOpen) {
        gsap.set(root, {
          visibility: "visible",
          pointerEvents: "auto",
        });

        gsap.set(panel, {
          xPercent: 100,
        });

        gsap.set(items, {
          y: 28,
          autoAlpha: 0,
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
            },
            0
          )

          .to(
            panel,
            {
              xPercent: 0,
              duration: 0.7,
              ease: "power4.out",
            },
            0
          )

          .to(
            items,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
            },
            0.18
          );

        return () => {
          timeline.kill();
        };
      }

      /*
       * ==========================
       * FERMETURE
       * ==========================
       */
      const timeline =
        gsap.timeline({
          onComplete: () => {
            gsap.set(root, {
              visibility: "hidden",
              pointerEvents: "none",
            });
          },
        });

      timeline
        .to(
          panel,
          {
            xPercent: 100,
            duration: 0.45,
            ease: "power3.inOut",
          },
          0
        )

        .to(
          items,
          {
            autoAlpha: 0,
            y: 18,
            duration: 0.2,
            stagger: 0.015,
            ease: "power2.in",
          },
          0
        )

        .to(
          root,
          {
            autoAlpha: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          0.12
        );

      return () => {
        timeline.kill();
      };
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
      {/* =========================
          OVERLAY
      ========================== */}

      <button
        type="button"
        aria-label="Fermer le menu"
        tabIndex={isOpen ? 0 : -1}
        className="
          absolute
          inset-0
          z-0
          h-full
          w-full
          cursor-default
        "
        onClick={onClose}
      />

      {/* =========================
          PANNEAU
      ========================== */}

      <div
        data-mobile-panel
        className="
          absolute
          bottom-0
          right-0
          top-0
          z-10
          flex
          w-[min(92vw,460px)]
          flex-col
          overflow-y-auto
          bg-mtts-navy-950
          px-6
          pb-8
          pt-5
          text-white
          shadow-2xl
          will-change-transform
          sm:px-8
        "
      >
        {/* =========================
            HEADER DU MENU
        ========================== */}

        <div
          className="
            flex
            shrink-0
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
              shrink-0
              items-center
              justify-center
              rounded-full
              border
              border-white/15
              bg-white/5
              text-white
              transition-all
              duration-300
              hover:border-white/25
              hover:bg-white/10
            "
          >
            <X size={21} />
          </button>
        </div>

        {/* =========================
            CONTENU
        ========================== */}

        <div
          className="
            mt-14
            flex
            min-h-0
            flex-1
            flex-col
          "
        >
          <span
            data-mobile-item
            className="
              mtts-eyebrow
              mb-6
              block
              text-mtts-blue-300
            "
          >
            Navigation
          </span>

          {/* =========================
              NAVIGATION
          ========================== */}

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
                        w-full
                        items-center
                        justify-between
                        gap-4
                        py-5
                        font-display
                        text-xl
                        font-semibold
                        transition-colors
                        duration-300

                        ${
                          isActive
                            ? "text-mtts-blue-300"
                            : "text-white hover:text-mtts-blue-300"
                        }
                      `}
                    >
                      <span
                        className="
                          flex
                          min-w-0
                          items-center
                          gap-4
                        "
                      >
                        <span
                          className="
                            shrink-0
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

                        <span>
                          {item.label}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="
                          shrink-0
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

          {/* =========================
              CONTACT
          ========================== */}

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
                  duration-300
                  hover:text-white
                "
              >
                <Phone
                  size={17}
                  className="
                    shrink-0
                    text-mtts-blue-300
                  "
                />

                <span>
                  {mainPhone}
                </span>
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
                  duration-300
                  hover:text-white
                "
              >
                <Mail
                  size={17}
                  className="
                    shrink-0
                    text-mtts-blue-300
                  "
                />

                <span
                  className="
                    break-all
                  "
                >
                  {siteConfig.email}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;