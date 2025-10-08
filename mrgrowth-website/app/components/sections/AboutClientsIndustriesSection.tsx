import { BMR_GROWTH_DATA } from '@/lib/constants';

const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 flex-shrink-0 text-primary-blue"
        viewBox="0 0 20 20"
        fill="currentColor"
        {...props}
    >
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

const AboutClientsIndustriesSection = () => {
  const { idealClients, industries } = BMR_GROWTH_DATA.pages.about;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-16 lg:grid-cols-2">

          <div>
            <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">{idealClients.headline}</h2>
            <p className="mt-4 text-xl text-gray">{idealClients.subtitle}</p>
            <p className="mt-4 text-base text-gray">{idealClients.description}</p>
            <ul className="mt-6 space-y-4">
              {idealClients.checklist.map((item) => (
                <li key={item} className="flex items-start">
                  <CheckIcon />
                  <span className="ml-3 text-base text-gray">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">{industries.headline}</h2>
            <p className="mt-4 text-xl text-gray">{industries.subtitle}</p>
            <p className="mt-4 text-base text-gray">{industries.description}</p>
            <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4">
                {industries.list.map((industry) => (
                    <span key={industry} className="text-base text-gray">{industry}</span>
                ))}
            </div>
            <p className="mt-6 text-base font-semibold text-dark-navy">{industries.note}</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutClientsIndustriesSection;