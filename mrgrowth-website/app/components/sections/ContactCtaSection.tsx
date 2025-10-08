import { BMR_GROWTH_DATA } from '@/lib/constants';
import { Button } from '@/app/components/ui/Button';

const ContactCtaSection = () => {
  const { ctaSection } = BMR_GROWTH_DATA.pages.contact;

  return (
    <section className="bg-dark-navy">
      <div className="container mx-auto px-4 py-16 text-center sm:py-20">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          {ctaSection.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-light-gray">
          {ctaSection.description}
        </p>
        <div className="mt-8">
          <Button href={ctaSection.cta_button.link} size="lg" variant="primary">
            {ctaSection.cta_button.text}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactCtaSection;