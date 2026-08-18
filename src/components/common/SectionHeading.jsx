import { cn } from "@/lib/utils";

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  inverse = false,
  className = "",
}) => {
  const centered =
    align === "center";

  return (
    <div
      className={cn(
        centered
          ? "mx-auto text-center"
          : "",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            `
              mtts-eyebrow
              mb-5
              inline-flex
              items-center
              gap-3
            `,
            inverse
              ? "text-mtts-blue-300"
              : "text-mtts-blue-600"
          )}
        >
          <span
            className={cn(
              "h-px w-8",
              inverse
                ? "bg-mtts-blue-300"
                : "bg-mtts-blue-500"
            )}
          />

          {eyebrow}
        </div>
      )}

      <h2
        className={cn(
          `
            mtts-heading-lg
            max-w-4xl
          `,
          centered && "mx-auto",
          inverse
            ? "text-white"
            : "text-mtts-navy-950"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            `
              mt-6
              max-w-2xl
              text-[16px]
              leading-8
              md:text-[17px]
            `,
            centered && "mx-auto",
            inverse
              ? "text-white/65"
              : "text-mtts-slate-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;