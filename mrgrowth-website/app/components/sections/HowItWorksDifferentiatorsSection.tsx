import { BMR_GROWTH_DATA } from '@/lib/constants';

const DifferentiatorIcon = () => (
    <svg className="h-8 w-8 text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

const HowItWorksDifferentiatorsSection = () => {
  const { differentiators } = BMR_GROWTH_DATA.pages.howItWorks;

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
            {differentiators.headline}
          </h2>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.items.map((item) => (
            <div key={item.title} className="rounded-lg bg-white p-6 shadow-md">
                <div className="flex-shrink-0">
                    <DifferentiatorIcon />
                </div>
                <h3 className="mt-4 text-xl font-bold text-dark-navy">{item.title}</h3>
                <p className="mt-2 text-base text-gray">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksDifferentiatorsSection;