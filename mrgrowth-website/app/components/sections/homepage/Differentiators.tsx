import { BMR_GROWTH_DATA } from '@/lib/constants';

const FeatureIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-primary-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        {...props}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const Differentiators = () => {
  const { differentiators } = BMR_GROWTH_DATA.pages.home;

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
            {differentiators.headline}
          </h2>
        </div>
        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.items.map((item) => (
            <div key={item.title} className="rounded-lg bg-white p-6 shadow-lg">
              <div className="flex-shrink-0">
                <FeatureIcon />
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

export default Differentiators;