import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

const variants = {
  primary: `
    bg-mtts-blue-500
    text-white
    shadow-[0_12px_35px_rgba(10,164,250,0.25)]
    hover:bg-mtts-blue-600
    hover:shadow-[0_18px_45px_rgba(10,164,250,0.32)]
  `,

  navy: `
    bg-mtts-navy-950
    text-white
    shadow-[0_12px_35px_rgba(5,16,98,0.18)]
    hover:bg-mtts-navy-900
  `,

  light: `
    bg-white
    text-mtts-navy-950
    shadow-[0_12px_35px_rgba(0,0,0,0.12)]
    hover:bg-mtts-ice-50
  `,

  outline: `
    border
    border-mtts-navy-950/15
    bg-transparent
    text-mtts-navy-950
    hover:border-mtts-blue-500
    hover:text-mtts-blue-600
  `,

  outlineLight: `
    border
    border-white/25
    bg-white/5
    text-white
    backdrop-blur-md
    hover:border-white/50
    hover:bg-white/10
  `,

  ghost: `
    bg-transparent
    text-mtts-navy-950
    hover:bg-mtts-navy-950/5
  `,
};

const sizes = {
  sm: "min-h-11 px-5 text-sm",

  md: "min-h-13 px-6 text-sm md:text-[15px]",

  lg: "min-h-14 px-7 text-[15px] md:px-8 md:text-base",
};

const ButtonContent = ({
  children,
  showArrow,
}) => (
  <>
    <span>{children}</span>

    {showArrow && (
      <ArrowUpRight
        size={18}
        strokeWidth={2}
        className="
          transition-transform
          duration-300
          group-hover:translate-x-0.5
          group-hover:-translate-y-0.5
        "
      />
    )}
  </>
);

const Button = ({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  showArrow = true,
  className = "",
  type = "button",
  ...props
}) => {
  const classes = cn(
    `
      group
      inline-flex
      items-center
      justify-center
      gap-2.5
      rounded-full
      font-bold
      tracking-[-0.01em]
      transition-all
      duration-300
      ease-out
      hover:-translate-y-0.5
      active:translate-y-0
    `,
    variants[variant],
    sizes[size],
    className
  );

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        {...props}
      >
        <ButtonContent
          showArrow={showArrow}
        >
          {children}
        </ButtonContent>
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...props}
      >
        <ButtonContent
          showArrow={showArrow}
        >
          {children}
        </ButtonContent>
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      {...props}
    >
      <ButtonContent
        showArrow={showArrow}
      >
        {children}
      </ButtonContent>
    </button>
  );
};

export default Button;