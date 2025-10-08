import { BMR_GROWTH_DATA } from '@/lib/constants';
import { Button } from '@/app/components/ui/Button';

const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 flex-shrink-0 text-primary-blue"
        viewBox="0 0 20 20"
        fill="currentColor"
        {...props}
    >
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1.707-5.293a1 1 0 01-1.414-1.414l-2-2a1 1 0 111.414-1.414L8 10.586l4.293-4.293a1 1 0 111.414 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
    </svg>
);

const ServicesInvestmentSection = () => {
  const { investment } = BMR_GROWTH_DATA.pages.services;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
                {investment.headline}
            </h2>
            <p className="mt-4 text-xl font-semibold text-dark-navy">{investment.title}</p>
            <p className="mt-2 text-lg text-gray">{investment.description}</p>
        </div>
        <div className="mx-auto mt-12 max-w-lg">
            <div className="rounded-lg border border-light-gray p-8">
                <ul className="space-y-4">
                {investment.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                        <CheckIcon />
                        <span className="ml-3 text-base font-medium text-dark-navy">{feature}</span>
                    </li>
                ))}
                </ul>
            </div>
        </div>
        <div className="mx-auto mt-12 max-w-3xl text-center">
            <h3 className="text-xl font-bold text-dark-navy">{investment.philosophy.title}</h3>
            <p className="mt-2 text-lg text-gray">{investment.philosophy.description}</p>
        </div>
        <div className="mt-12 text-center">
            <Button href={investment.cta.link} size="lg">
                {investment.cta.text}
            </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesInvestmentSection;