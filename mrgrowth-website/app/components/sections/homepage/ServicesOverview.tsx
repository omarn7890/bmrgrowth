import { BMR_GROWTH_DATA } from '@/lib/constants';

const ServicesOverview = () => {
  const { servicesOverview } = BMR_GROWTH_DATA.pages.home;

  return (
    <section className="py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
            {servicesOverview.headline}
          </h2>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {servicesOverview.services.map((service) => (
            <div key={service.name} className="rounded-lg border border-light-gray p-6">
              <h3 className="text-xl font-bold text-dark-navy">{service.name}</h3>
              <p className="mt-2 text-base text-gray">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;