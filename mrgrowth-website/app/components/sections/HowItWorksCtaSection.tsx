import { BMR_GROWTH_DATA } from '@/lib/constants';
import { Button } from '@/app/components/ui/Button';

const HowItWorksCtaSection = () => {
  const { ctaSection } = BMR_GROWTH_DATA.pages.howItWorks;

  return (
    <section className="bg-primary-blue">
      <div className="container mx-auto px-4 py-16 text-center sm:py-20">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          {ctaSection.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-light-blue">
          {ctaSection.description}
        </p>
        <div className="mt-8">
          <Button href={ctaSection.cta_button.link} size="lg" variant="secondary">
            {ctaSection.cta_button.text}
          </Button>
        </div>
        <p className="mx-auto mt-4 max-w-3xl text-sm text-light-blue/80">
            {ctaSection.subtext}
        </p>
      </div>
    </section>
  );
};

export default HowItWorksCtaSection;