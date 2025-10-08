import { BMR_GROWTH_DATA } from '@/lib/constants';
import { Button } from '@/app/components/ui/Button';

const HeroSection = () => {
  const { heroSection } = BMR_GROWTH_DATA.pages.home;

  return (
    <section className="bg-light-gray py-20 md:py-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-dark-navy sm:text-5xl md:text-6xl">
          {heroSection.headline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray md:text-xl">
          {heroSection.subheadline}
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-base text-gray">
          {heroSection.description}
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Button href={heroSection.cta_buttons[0].link} size="lg">
            {heroSection.cta_buttons[0].text}
          </Button>
          <Button href={heroSection.cta_buttons[1].link} size="lg" variant="outline">
            {heroSection.cta_buttons[1].text}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;