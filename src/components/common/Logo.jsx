import { Link } from "react-router";

import colorLogo from "@/assets/brand/logo-mtts-transparent.png";
import whiteLogo from "@/assets/brand/logo-mtts-white.png";

import { cn } from "@/lib/utils";

const sizes = {
  sm: "h-10 w-10",
  md: "h-12 w-12",
  lg: "h-16 w-16",
  xl: "h-20 w-20",
};

const Logo = ({
  variant = "color",
  size = "md",
  showText = true,
  className = "",
  onClick,
}) => {
  const image =
    variant === "white"
      ? whiteLogo
      : colorLogo;

  const light =
    variant === "white";

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="MTTS - Accueil"
      className={cn(
        `
          inline-flex
          items-center
          gap-3
          shrink-0
        `,
        className
      )}
    >
      <img
        src={image}
        alt="Logo MOTOA Transport Transit et Services"
        className={cn(
          sizes[size],
          "shrink-0 object-contain"
        )}
      />

      {showText && (
        <div
          className="
            hidden
            leading-none
            sm:block
          "
        >
          <div
            className={cn(
              `
                font-display
                text-[15px]
                font-extrabold
                tracking-[0.08em]
              `,
              light
                ? "text-white"
                : "text-mtts-navy-950"
            )}
          >
            MTTS
          </div>

          <div
            className={cn(
              `
                mt-1.5
                text-[9px]
                font-bold
                uppercase
                tracking-[0.08em]
              `,
              light
                ? "text-white/60"
                : "text-mtts-slate-500"
            )}
          >
            Transport · Transit · Services
          </div>
        </div>
      )}
    </Link>
  );
};

export default Logo;