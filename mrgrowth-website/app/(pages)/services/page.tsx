import ServicesIntroSection from '@/app/components/sections/ServicesIntroSection';
import ServicesDetailsSection from '@/app/components/sections/ServicesDetailsSection';
import ServicesIntegrationSection from '@/app/components/sections/ServicesIntegrationSection';
import ServicesInvestmentSection from '@/app/components/sections/ServicesInvestmentSection';
import ServicesCtaSection from '@/app/components/sections/ServicesCtaSection';

const ServicesPage = () => {
  return (
    <>
      <ServicesIntroSection />
      <ServicesDetailsSection />
      <ServicesIntegrationSection />
      <ServicesInvestmentSection />
      <ServicesCtaSection />
    </>
  );
};

export default ServicesPage;