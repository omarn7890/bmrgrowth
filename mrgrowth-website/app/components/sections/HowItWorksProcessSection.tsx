import { BMR_GROWTH_DATA } from '@/lib/constants';

const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 flex-shrink-0 text-primary-blue"
        viewBox="0 0 20 20"
        fill="currentColor"
        {...props}
    >
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1.707-5.293a1 1 0 01-1.414-1.414l-2-2a1 1 0 111.414-1.414L8 10.586l4.293-4.293a1 1 0 111.414 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
    </svg>
);

const HowItWorksProcessSection = () => {
  const { stages } = BMR_GROWTH_DATA.pages.howItWorks;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="space-y-24">
          {stages.map((stage) => (
            <div key={stage.id} className="grid gap-12 lg:grid-cols-3 lg:gap-16">
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                    <p className="text-sm font-bold uppercase tracking-wider text-primary-blue">{`STAGE ${stage.id}`}</p>
                    <h2 className="mt-2 text-3xl font-bold text-dark-navy">{stage.name.split(': ')[1]}</h2>
                    <p className="mt-4 text-base text-gray">{`Duration: ${stage.duration}`}</p>
                    <p className="text-base text-gray">{`Your Involvement: ${stage.involvement}`}</p>
                    <div className="mt-6 rounded-lg border border-light-blue bg-light-blue/10 p-4">
                        <h4 className="font-bold text-dark-navy">Why This Matters:</h4>
                        <p className="mt-2 text-sm text-gray">{stage.whyItMatters}</p>
                    </div>
                </div>
              </div>
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold text-dark-navy">What We're Doing:</h3>
                <p className="mt-4 text-lg text-gray">{stage.description}</p>
                <div className="mt-8 space-y-8">
                  {Object.entries(stage.activities).map(([category, tasks]) => (
                    <div key={category}>
                      <h4 className="text-lg font-semibold text-dark-navy">{category}</h4>
                      <ul className="mt-4 space-y-3">
                        {tasks.map((task) => (
                          <li key={task} className="flex items-start">
                            <CheckIcon />
                            <span className="ml-3 text-base text-gray">{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-10 rounded-lg bg-light-gray p-6">
                    <h4 className="text-lg font-bold text-dark-navy">What You Get:</h4>
                    <p className="mt-2 text-base text-gray">{stage.deliverable}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksProcessSection;