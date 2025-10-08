"use client";
import { useState } from 'react';
import { BMR_GROWTH_DATA } from '@/lib/constants';
import { Button } from '@/app/components/ui/Button';

const MockInterviewQuiz = () => {
  const { quiz, ctaSection } = BMR_GROWTH_DATA.pages.mockInterview;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [resultId, setResultId] = useState<string | null>(null);

  const handleAnswer = (questionId: number, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateResults();
      setShowResults(true);
    }
  };

  const calculateResults = () => {
    // This is a simple heuristic to determine the result. A real implementation might be more complex.
    if (answers[3] === 'no_brand' || answers[2] === 'brand_identity') {
      setResultId('identity');
    } else if (answers[1] === 'scale' || answers[4] === 'solid_digital_marketing') {
      setResultId('transformation');
    } else if (answers[2] === 'website_conversion' || answers[2] === 'traffic_leads') {
      setResultId('growth');
    } else {
      setResultId('performance');
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowResults(false);
    setResultId(null);
  };

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const result = quiz.results.possible_outcomes.find(o => o.id === resultId);
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  return (
    <div className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl rounded-lg bg-light-gray p-8 shadow-lg">
          {!showResults ? (
            <div>
              <div className="mb-8">
                <div className="h-2 w-full rounded-full bg-gray/20">
                  <div style={{ width: `${progress}%` }} className="h-2 rounded-full bg-primary-blue transition-all duration-300"></div>
                </div>
                <p className="mt-2 text-sm text-gray">Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
              </div>
              <h2 className="text-2xl font-bold text-dark-navy">{currentQuestion.question}</h2>
              <div className="mt-6 space-y-4">
                {currentQuestion.options.map(option => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(currentQuestion.id, option.value)}
                    className="block w-full rounded-lg border border-gray/30 bg-white p-4 text-left text-lg text-dark-navy hover:border-primary-blue hover:bg-primary-blue/5"
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h2 className="text-3xl font-bold text-dark-navy">Your Recommended Strategy</h2>
              {result && (
                <div className="mt-6 rounded-lg border border-primary-blue bg-white p-6">
                  <h3 className="text-2xl font-bold text-primary-blue">{result.title}</h3>
                  <p className="mt-4 text-lg text-gray">{result.description}</p>
                  <div className="mt-6">
                    <h4 className="font-semibold text-dark-navy">Includes services like:</h4>
                    <ul className="mt-2 text-gray">
                      {result.services.map(service => <li key={service}>{service}</li>)}
                    </ul>
                  </div>
                </div>
              )}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-dark-navy">{ctaSection.headline}</h3>
                <p className="mx-auto mt-4 max-w-xl text-lg text-gray">{ctaSection.description}</p>
                <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                    <Button href={ctaSection.cta_button.link} size="lg">
                        {ctaSection.cta_button.text}
                    </Button>
                    <Button onClick={restartQuiz} variant="outline" size="lg">
                        Retake the Quiz
                    </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MockInterviewQuiz;