import { BMR_GROWTH_DATA } from '@/lib/constants';

const ServicesIntroSection = () => {
  const { introduction } = BMR_GROWTH_DATA.pages.services;

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-dark-navy sm:text-5xl md:text-6xl">
            {introduction.headline}
          </h1>
          <p className="mt-6 text-lg text-gray">{introduction.reality}</p>
          <p className="mt-4 text-lg font-semibold text-dark-navy">{introduction.question}</p>
          <p className="mt-4 text-lg text-gray">{introduction.statement}</p>
        </div>
      </div>
    </section>
  );
};

export default ServicesIntroSection;