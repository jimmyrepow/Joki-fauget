import { Hero } from "@/components/hero/Hero";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { PortfolioPreviewSection } from "@/components/sections/PortfolioPreviewSection";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { ServicePreviewSection } from "@/components/sections/ServicePreviewSection";
import { links } from "@/config/links";
import { consultationSectionCopy } from "@/data/consultation";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicePreviewSection />
      <PortfolioPreviewSection />
      <ProcessStepsSection />
      <BenefitsSection />
      <FaqSection
        id="faq"
        tone="cream"
        label="Pertanyaan umum"
        title="Yang paling sering ditanya"
        description="Lima jawaban teratas untuk membantu Anda memulai. Ada pertanyaan lain?"
        link={{ href: links.faq, label: "Lihat FAQ lengkap" }}
        limit={5}
      />
      <ConsultationSection
        description={consultationSectionCopy.homeDescription}
        points={consultationSectionCopy.homePoints}
      />
    </>
  );
}
