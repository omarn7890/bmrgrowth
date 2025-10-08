import { BMR_GROWTH_DATA } from '@/lib/constants';

const IntegrationIcon = () => (
    <svg className="h-10 w-10 text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const ServicesIntegrationSection = () => {
  const { integration } = BMR_GROWTH_DATA.pages.services;

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
            {integration.headline}
          </h2>
          <p className="mt-4 text-xl font-semibold text-dark-navy">{integration.title}</p>
          <p className="mt-2 text-lg text-gray">{integration.description}</p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {integration.points.map((point) => (
            <div key={point.title} className="rounded-lg bg-white p-6 text-center shadow-lg">
              <div className="flex justify-center">
                <IntegrationIcon />
              </div>
              <h3 className="mt-5 text-lg font-bold text-dark-navy">{point.title}</h3>
              <p className="mt-2 text-base text-gray">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesIntegrationSection;