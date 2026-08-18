import {
  Link,
} from "react-router";

import {
  ArrowLeft,
} from "lucide-react";

import Container from "@/components/common/Container";

import usePageTitle from "@/hooks/usePageTitle";

const NotFoundPage = () => {
  usePageTitle(
    "Page introuvable"
  );

  return (
    <main
      className="
        flex
        min-h-[85vh]
        items-center
        bg-mtts-navy-950
        pb-24
        pt-40
        text-white
      "
    >
      <Container>
        <div
          className="
            mx-auto
            max-w-3xl
            text-center
          "
        >
          <div
            className="
              font-display
              text-[clamp(7rem,20vw,13rem)]
              font-bold
              leading-none
              tracking-[-0.08em]
              text-mtts-blue-500
            "
          >
            404
          </div>

          <h1
            className="
              mt-4
              text-3xl
              text-white
              md:text-5xl
            "
          >
            Cette route ne mène
            nulle part.
          </h1>

          <p
            className="
              mx-auto
              mt-6
              max-w-xl
              text-white/55
            "
          >
            La page recherchée
            n'existe pas ou a été
            déplacée.
          </p>

          <Link
            to="/"
            className="
              mt-9
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-white
              px-6
              py-3.5
              text-sm
              font-bold
              text-mtts-navy-950
              transition-transform
              hover:-translate-y-0.5
            "
          >
            <ArrowLeft size={17} />

            Retour à l'accueil
          </Link>
        </div>
      </Container>
    </main>
  );
};

export default NotFoundPage;