import { BMR_GROWTH_DATA } from '@/lib/constants';

const AboutIntroSection = () => {
  const { introduction } = BMR_GROWTH_DATA.pages.about;

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-dark-navy sm:text-5xl md:text-6xl">
            {introduction.headline}
          </h1>
        </div>
        <div className="mx-auto mt-12 max-w-4xl space-y-6 text-lg text-gray">
          <h2 className="text-2xl font-bold text-dark-navy text-center">{introduction.story.title}</h2>
          {introduction.story.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutIntroSection;