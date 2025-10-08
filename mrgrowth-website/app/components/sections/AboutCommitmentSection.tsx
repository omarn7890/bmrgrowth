import { BMR_GROWTH_DATA } from '@/lib/constants';

const CommitmentIcon = () => (
    <svg className="h-7 w-7 text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

const AboutCommitmentSection = () => {
  const { commitment } = BMR_GROWTH_DATA.pages.about;

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
                {commitment.headline}
            </h2>
            <p className="mt-4 text-xl text-gray">
                {commitment.subtitle}
            </p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {commitment.items.map((item) => (
            <div key={item.title} className="rounded-lg bg-white p-6 shadow-md">
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <CommitmentIcon />
                    </div>
                    <h3 className="ml-4 text-xl font-bold text-dark-navy">{item.title}</h3>
                </div>
                <p className="mt-4 text-base text-gray">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutCommitmentSection;