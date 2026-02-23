
import React, { useState, useEffect } from 'react';
import { Quote } from '../types';
import { AUTHORS } from '../constants';

interface QuizCardProps {
  quote: Quote;
  onAnswer: (selected: string) => void;
  isAnswered: boolean;
  selectedAuthor: string | null;
}

const QuizCard: React.FC<QuizCardProps> = ({ quote, onAnswer, isAnswered, selectedAuthor }) => {
  const [options, setOptions] = useState<string[]>([]);

  useEffect(() => {
    // Generate options only once per quote
    const others = AUTHORS.filter(a => a !== quote.author);
    const shuffledOthers = [...others].sort(() => 0.5 - Math.random());
    const finalOptions = [quote.author, ...shuffledOthers.slice(0, 3)].sort(() => 0.5 - Math.random());
    setOptions(finalOptions);
  }, [quote]);

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
      <div className="bg-slate-50 p-8 border-b border-slate-100">
        <h2 className="text-sm font-semibold tracking-wider text-blue-600 uppercase mb-4">Chi ha scritto queste parole?</h2>
        <div className="serif-text text-3xl md:text-4xl italic text-slate-800 leading-relaxed text-center py-6">
          "{quote.text}"
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {options.map((option) => {
            const isCorrect = option === quote.author;
            const isSelected = option === selectedAuthor;
            
            let btnClass = "p-6 text-xl font-medium rounded-xl border-2 transition-all duration-200 text-left ";
            
            if (!isAnswered) {
              btnClass += "border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 shadow-sm";
            } else {
              if (isCorrect) {
                btnClass += "border-green-500 bg-green-50 text-green-700 shadow-none";
              } else if (isSelected && !isCorrect) {
                btnClass += "border-red-500 bg-red-50 text-red-700 shadow-none";
              } else {
                btnClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-60 shadow-none";
              }
            }

            return (
              <button
                key={option}
                onClick={() => !isAnswered && onAnswer(option)}
                disabled={isAnswered}
                className={btnClass}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isAnswered && isCorrect && (
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
