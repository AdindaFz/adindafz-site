import { BaselineParallaxStage } from "@/components/BaselineParallaxStage";
import { ScaleRevealSection } from "@/components/ScaleRevealSection";
import { RunbookAccordion } from "@/components/RunbookAccordion";

export default function HomePage() {
  return (
    <>
      <BaselineParallaxStage />
      <ScaleRevealSection>
        <RunbookAccordion />
      </ScaleRevealSection>
    </>
  );
}
