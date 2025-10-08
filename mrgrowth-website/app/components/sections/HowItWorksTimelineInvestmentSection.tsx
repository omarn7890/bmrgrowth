import { BMR_GROWTH_DATA } from '@/lib/constants';

const HowItWorksTimelineInvestmentSection = () => {
  const { timeline, investment } = BMR_GROWTH_DATA.pages.howItWorks;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-16 lg:grid-cols-2">

          {/* Timeline Section */}
          <div>
            <h2 className="text-3xl font-bold text-dark-navy">{timeline.headline}</h2>
            <p className="mt-4 text-lg text-gray">{timeline.description}</p>
            <ul className="mt-6 space-y-2">
              {timeline.items.map((item) => (
                <li key={item} className="text-base text-gray">{item}</li>
              ))}
            </ul>
            <p className="mt-4 font-bold text-dark-navy">{timeline.totalTime}</p>
            <div className="mt-6 rounded-lg border border-light-gray p-4">
              <p className="text-sm text-gray">{timeline.whyThisTimeline}</p>
            </div>
             <div className="mt-6">
                <h4 className="font-semibold text-dark-navy">{timeline.needFaster.title}</h4>
                <p className="text-sm text-gray">{timeline.needFaster.description}</p>
             </div>
          </div>

          {/* Investment Section */}
          <div>
            <h2 className="text-3xl font-bold text-dark-navy">{investment.headline}</h2>
            <p className="mt-4 text-lg text-gray">{investment.description}</p>
            <ul className="mt-6 space-y-2">
              {investment.pricingModels.map((model) => (
                <li key={model} className="text-base text-gray">{model}</li>
              ))}
            </ul>
            <div className="mt-6">
                <h4 className="font-semibold text-dark-navy">{investment.paymentStructure.title}</h4>
                <p className="text-base text-gray">{investment.paymentStructure.description}</p>
            </div>
            <div className="mt-6">
                <h4 className="font-semibold text-dark-navy">{investment.noSurprises.title}</h4>
                <p className="text-base text-gray">{investment.noSurprises.description}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HowItWorksTimelineInvestmentSection;