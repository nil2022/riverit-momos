import { BrandStrip } from '@/components/BrandStrip';
import { ClosingSection } from '@/components/ClosingSection';
import { Footer } from '@/components/Footer';
import { MomoExperience } from '@/components/MomoExperience';

export default function HomePage() {
  return (
    <MomoExperience
      brandStrip={<BrandStrip />}
      closingSection={<ClosingSection />}
      footer={<Footer />}
    />
  );
}
