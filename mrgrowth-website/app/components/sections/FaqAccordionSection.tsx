"use client"
import { useState } from 'react';
import { BMR_GROWTH_DATA } from '@/lib/constants';

const PlusIcon = () => (
    <svg className="h-6 w-6 text-gray-500 group-hover:text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
);

const MinusIcon = () => (
    <svg className="h-6 w-6 text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" /></svg>
);

const FaqAccordionSection = () => {
  const { questionSections } = BMR_GROWTH_DATA.pages.faq;
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const toggleQuestion = (question: string) => {
    setOpenQuestion(openQuestion === question ? null : question);
  };

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-1">
             <h2 className="text-3xl font-bold text-dark-navy">Question Categories</h2>
             <ul className="mt-6 space-y-2">
                {questionSections.map(section => (
                    <li key={section.category}>
                        <a href={`#${section.category.replace(/\s+/g, '-')}`} className="text-lg text-gray hover:text-primary-blue">
                            {section.category}
                        </a>
                    </li>
                ))}
             </ul>
          </div>
          <div className="lg:col-span-2">
            <div className="space-y-12">
                {questionSections.map(section => (
                    <div key={section.category} id={section.category.replace(/\s+/g, '-')}>
                        <h3 className="text-2xl font-bold text-dark-navy border-b border-light-gray pb-4">
                            {section.category}
                        </h3>
                        <div className="mt-6 divide-y divide-light-gray">
                            {section.questions.map((q) => (
                            <div key={q.question} className="py-5">
                                <button
                                    onClick={() => toggleQuestion(q.question)}
                                    className="group flex w-full items-center justify-between text-left"
                                >
                                <span className="text-lg font-medium text-dark-navy group-hover:text-primary-blue">{q.question}</span>
                                <span className="ml-6 flex h-7 items-center">
                                    {openQuestion === q.question ? <MinusIcon /> : <PlusIcon />}
                                </span>
                                </button>
                                {openQuestion === q.question && (
                                <div className="mt-4 pr-12">
                                    <p className="text-base text-gray">{q.answer}</p>
                                </div>
                                )}
                            </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqAccordionSection;