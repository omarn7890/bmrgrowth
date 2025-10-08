import { BMR_GROWTH_DATA } from '@/lib/constants';
import { Button } from '@/app/components/ui/Button';

const Process = () => {
  const { process } = BMR_GROWTH_DATA.pages.home;

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
            {process.headline}
          </h2>
        </div>
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step) => (
            <div key={step.title} className="text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg mx-auto">
                <span className="text-xl font-bold text-primary-blue">{step.title.split('.')[0]}</span>
              </div>
              <h3 className="mt-6 text-lg font-bold uppercase text-dark-navy">{step.title.split('. ')[1]}</h3>
              <p className="mt-2 text-base text-gray">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button href={process.cta.link} size="lg">
            {process.cta.text}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Process;