import React, { useState } from 'react';
import { QUESTIONS } from '../constants';
import { DoshaType, DoshaScore } from '../types';
import { ArrowRight, CheckCircle } from 'lucide-react';

interface DoshaQuizProps {
  onComplete: (scores: DoshaScore) => void;
}

const DoshaQuiz: React.FC<DoshaQuizProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<DoshaScore>({
    [DoshaType.Vata]: 0,
    [DoshaType.Pitta]: 0,
    [DoshaType.Kapha]: 0
  });

  const handleAnswer = (dosha: DoshaType) => {
    const newScores = { ...scores, [dosha]: scores[dosha] + 1 };
    setScores(newScores);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onComplete(newScores);
    }
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / QUESTIONS.length) * 100;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-3xl font-serif text-ayur-primary mb-2">Discover Your Prakriti</h2>
        <p className="text-ayur-dark/70">Answer these questions to reveal your unique body-mind constitution.</p>
        
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
          <div className="bg-ayur-secondary h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="text-right text-xs text-gray-500 mt-1">Question {currentQuestionIndex + 1} of {QUESTIONS.length}</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 border border-ayur-light relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <img src="https://picsum.photos/200/200?blur=5" alt="texture" className="rounded-full w-32 h-32" />
        </div>

        <span className="inline-block px-3 py-1 bg-ayur-light text-ayur-primary rounded-full text-xs font-bold tracking-wider mb-4 uppercase">
          {currentQuestion.category}
        </span>
        
        <h3 className="text-2xl font-medium text-ayur-dark mb-8">{currentQuestion.text}</h3>

        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(option.dosha)}
              className="w-full text-left p-4 rounded-lg border border-gray-200 hover:border-ayur-primary hover:bg-ayur-primary/5 transition-all duration-200 group flex items-center justify-between"
            >
              <span className="text-lg text-gray-700 group-hover:text-ayur-primary">{option.text}</span>
              <ArrowRight className="text-ayur-secondary opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoshaQuiz;