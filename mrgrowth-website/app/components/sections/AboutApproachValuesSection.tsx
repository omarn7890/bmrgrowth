import { BMR_GROWTH_DATA } from '@/lib/constants';

const AboutApproachValuesSection = () => {
  const { approach, values } = BMR_GROWTH_DATA.pages.about;

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-20 lg:grid-cols-2">

          <div>
            <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">{approach.headline}</h2>
            <p className="mt-4 text-xl text-gray">{approach.subtitle}</p>
            <div className="mt-10 space-y-8">
              {approach.steps.map((step) => (
                <div key={step.id} className="flex">
                  <div className="flex-shrink-0">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-blue text-white font-bold">{step.id}</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-dark-navy">{step.title}</h3>
                    <p className="mt-1 text-base text-gray">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">{values.headline}</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {values.items.map((value) => (
                <div key={value.title}>
                  <h3 className="text-xl font-bold text-dark-navy">{value.title}</h3>
                  <p className="mt-2 text-base text-gray">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutApproachValuesSection;