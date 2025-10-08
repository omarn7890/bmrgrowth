import HeroSection from '@/app/components/sections/homepage/HeroSection';
import ProblemStatement from '@/app/components/sections/homepage/ProblemStatement';
import Differentiators from '@/app/components/sections/homepage/Differentiators';
import ServicesOverview from '@/app/components/sections/homepage/ServicesOverview';
import Process from '@/app/components/sections/homepage/Process';
import WhoWeWorkWith from '@/app/components/sections/homepage/WhoWeWorkWith';
import Testimonials from '@/app/components/sections/homepage/Testimonials';
import CtaSection from '@/app/components/sections/homepage/CtaSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemStatement />
      <Differentiators />
      <ServicesOverview />
      <Process />
      <WhoWeWorkWith />
      <Testimonials />
      <CtaSection />
    </>
  );
}