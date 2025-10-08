import { BMR_GROWTH_DATA } from '@/lib/constants';

const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-6 w-6 flex-shrink-0 text-primary-blue"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );

const WhoWeWorkWith = () => {
  const { whoWeWorkWith } = BMR_GROWTH_DATA.pages.home;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
            {whoWeWorkWith.headline}
          </h2>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-2">
          {whoWeWorkWith.clients.map((client) => (
            <div key={client.title} className="rounded-lg border border-light-gray p-6">
                <h3 className="text-xl font-bold text-dark-navy">{client.title}</h3>
                <p className="mt-2 text-base text-gray">{client.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeWorkWith;