"use client"
import { useState } from 'react';
import { BMR_GROWTH_DATA } from '@/lib/constants';

const PlusIcon = () => (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
);

const MinusIcon = () => (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" /></svg>
);

const ContactFaqSection = () => {
  const { faq } = BMR_GROWTH_DATA.pages.contact;
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  return (
    <section className="bg-light-gray py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-dark-navy sm:text-4xl">
                {faq.headline}
            </h2>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="space-y-4">
            {faq.questions.map((q, index) => (
              <div key={q.question} className="rounded-lg border border-gray/20 bg-white">
                <button
                  onClick={() => toggleQuestion(index)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-medium text-dark-navy">{q.question}</span>
                  <span className="text-primary-blue">
                    {openQuestion === index ? <MinusIcon /> : <PlusIcon />}
                  </span>
                </button>
                {openQuestion === index && (
                  <div className="px-6 pb-6">
                    <p className="text-base text-gray">{q.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFaqSection;