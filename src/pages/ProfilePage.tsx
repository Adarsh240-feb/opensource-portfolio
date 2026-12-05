import { HeroSection } from '@/components/sections/HeroSection';
import { ImpactStripSection } from '@/components/sections/ImpactStripSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import type { ResolvedPortfolioData } from '@/data/content';

interface ProfilePageProps {
  data: ResolvedPortfolioData;
  onIntroStateChange?: (active: boolean) => void;
}

export function ProfilePage({ data, onIntroStateChange }: ProfilePageProps) {
  return (
    <>
      <HeroSection
        submittedCount={data.headline.submitted}
        mergedDisplay={data.headline.mergedDisplay}
        onIntroStateChange={onIntroStateChange}
      />
      <ImpactStripSection data={data} />
      <SkillsSection />
    </>
  );
}
