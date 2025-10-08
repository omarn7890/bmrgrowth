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
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const ProblemStatement = () => {
  const { problemStatement } = BMR_GROWTH_DATA.pages.home;

  return (
    <section className="py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
            {problemStatement.headline}
          </h2>
          <p className="mt-4 text-lg text-gray">
            {problemStatement.description}
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-2xl">
          <ul className="space-y-4">
            {problemStatement.checklist.map((item) => (
              <li key={item} className="flex items-start">
                <CheckIcon />
                <span className="ml-3 text-base font-medium text-dark-navy">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;