import { BMR_GROWTH_DATA } from '@/lib/constants';

const DifferentiatorIcon = () => (
    <svg className="h-8 w-8 text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const AboutDifferentiatorsSection = () => {
  const { differentiators } = BMR_GROWTH_DATA.pages.about;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
                {differentiators.headline}
            </h2>
            <p className="mt-4 text-xl text-gray">
                {differentiators.subtitle}
            </p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.items.map((item) => (
            <div key={item.title}>
                <div className="flex-shrink-0">
                    <DifferentiatorIcon />
                </div>
                <div className="mt-4">
                    <h3 className="text-xl font-bold text-dark-navy">{item.title}</h3>
                    <p className="mt-2 text-base text-gray">{item.description}</p>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutDifferentiatorsSection;