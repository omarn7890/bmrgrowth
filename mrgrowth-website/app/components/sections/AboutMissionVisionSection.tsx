import { BMR_GROWTH_DATA } from '@/lib/constants';

const AboutMissionVisionSection = () => {
  const { mission, vision } = BMR_GROWTH_DATA.pages.about;

  return (
    <section className="py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-16 md:grid-cols-2">
          <div className="rounded-lg bg-light-gray p-8">
            <h2 className="text-3xl font-bold text-dark-navy">{mission.headline}</h2>
            <p className="mt-4 text-lg text-gray">{mission.description}</p>
          </div>
          <div className="rounded-lg bg-light-gray p-8">
            <h2 className="text-3xl font-bold text-dark-navy">{vision.headline}</h2>
            <p className="mt-4 text-lg text-gray">{vision.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMissionVisionSection;