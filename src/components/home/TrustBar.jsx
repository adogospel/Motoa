import {
  BadgeCheck,
  Globe2,
  ShieldCheck,
  Truck,
} from "lucide-react";

import Container from "@/components/common/Container";

const trustItems = [
  {
    icon: BadgeCheck,
    title: "Douane",
    text: "Commissionnaire agréé",
  },
  {
    icon: ShieldCheck,
    title: "Prise en charge",
    text: "Suivi de bout en bout",
  },
  {
    icon: Truck,
    title: "Transport",
    text: "Flotte disponible",
  },
  {
    icon: Globe2,
    title: "Couverture",
    text: "Cameroun & CEMAC",
  },
];

const TrustBar = () => {
  return (
    <section
      className="
        relative
        z-20
        border-b
        border-mtts-navy-950/[0.07]
        bg-white
      "
    >
      <Container>
        <div
          className="
            grid
            divide-y
            divide-mtts-navy-950/[0.07]
            sm:grid-cols-2
            sm:divide-x
            sm:divide-y-0
            lg:grid-cols-4
          "
        >
          {trustItems.map(
            ({
              icon: Icon,
              title,
              text,
            }) => (
              <div
                key={title}
                className="
                  flex
                  items-center
                  gap-4
                  py-6
                  sm:px-5
                  lg:px-6
                  lg:py-7
                  first:pl-0
                  last:pr-0
                "
              >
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
                    size={20}
                    strokeWidth={1.8}
                  />
                </div>

                <div>
                  <p
                    className="
                      font-display
                      text-sm
                      font-semibold
                      text-mtts-navy-950
                    "
                  >
                    {title}
                  </p>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-mtts-slate-500
                    "
                  >
                    {text}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </Container>
    </section>
  );
};

export default TrustBar;