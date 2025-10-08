import { BMR_GROWTH_DATA } from '@/lib/constants';

const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 flex-shrink-0 text-primary-blue"
        viewBox="0 0 20 20"
        fill="currentColor"
        {...props}
    >
        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
    </svg>
);

const ServicesDetailsSection = () => {
  const { serviceDetails } = BMR_GROWTH_DATA.pages.services;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="space-y-20">
          {serviceDetails.map((service, index) => (
            <div key={service.id} className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-24 ${index % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
              <div className={index % 2 !== 0 ? 'lg:col-start-2' : ''}>
                <p className="font-semibold uppercase tracking-wide text-primary-blue">{`0${service.id}. ${service.name}`}</p>
                <h2 className="mt-2 text-3xl font-bold text-dark-navy sm:text-4xl">{service.title}</h2>
                <p className="mt-4 text-lg text-gray">{service.description}</p>
                <div className="mt-8">
                    <h3 className="text-xl font-bold text-dark-navy">What You Get:</h3>
                    <ul className="mt-4 space-y-3">
                        {service.whatYouGet.map(item => (
                            <li key={item} className="flex items-start">
                                <CheckIcon />
                                <span className="ml-3 text-base text-gray">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
              </div>
              <div className={`mt-10 lg:mt-0 ${index % 2 !== 0 ? 'lg:col-start-1' : ''}`}>
                <div className="rounded-lg bg-light-gray p-8">
                    <h3 className="font-bold text-dark-navy">Business Impact:</h3>
                    <p className="mt-2 text-gray">{service.businessImpact}</p>
                    <h3 className="mt-6 font-bold text-dark-navy">Ideal For:</h3>
                    <p className="mt-2 text-gray">{service.idealFor}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesDetailsSection;