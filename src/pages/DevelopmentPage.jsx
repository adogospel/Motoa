import PageHeader from "@/components/common/PageHeader";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

import usePageTitle from "@/hooks/usePageTitle";

const DevelopmentPage = ({
  eyebrow,
  title,
  description,
}) => {
  usePageTitle(title);

  return (
    <main>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <section
        className="
          mtts-section
          bg-white
        "
      >
        <Container>
          <SectionHeading
            eyebrow="MTTS"
            title="Cette section arrive prochainement."
            description="L'architecture du site est en place. Le contenu détaillé de cette page sera développé dans les prochaines étapes."
          />
        </Container>
      </section>
    </main>
  );
};

export default DevelopmentPage;