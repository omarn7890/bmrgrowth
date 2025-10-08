import { BMR_GROWTH_DATA } from '@/lib/constants';

const QuoteIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    className="h-12 w-12 text-light-gray"
    fill="currentColor"
    viewBox="0 0 32 32"
    {...props}
  >
    <path d="M9.333 8h-4.666v9.333h4.666v-9.333zM27.333 8h-4.666v9.333h4.666v-9.333zM25 19.333c0 2.946-2.387 5.333-5.333 5.333h-2.667v-2.667c1.473 0 2.667-1.193 2.667-2.667v-1.333h-4v-9.333h8v10.667zM7 19.333c0 2.946-2.387 5.333-5.333 5.333h-1.667v-2.667c1.473 0 2.667-1.193 2.667-2.667v-1.333h-4v-9.333h8v10.667z"></path>
  </svg>
);

const Testimonials = () => {
  const { testimonials } = BMR_GROWTH_DATA.pages.home;

  return (
    <section className="py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
            {testimonials.headline}
          </h2>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {testimonials.testimonials.map((testimonial) => (
            <div key={testimonial.author} className="rounded-lg bg-white p-8 shadow-lg">
              <div className="flex justify-start">
                <QuoteIcon />
              </div>
              <blockquote className="mt-4 text-lg text-dark-navy">
                <p>"{testimonial.quote}"</p>
              </blockquote>
              <footer className="mt-6">
                <p className="text-base font-semibold text-primary-blue">{testimonial.author}</p>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;