
import React from 'react';
import { Problem, ProblemStatus } from '../types';

interface ProblemRowProps {
  problem: Problem;
  onAnswerChange: (id: number, value: string) => void;
  onCheckAnswer: (id: number) => void;
}

const FeedbackIcon: React.FC<{ status: ProblemStatus }> = ({ status }) => {
  switch (status) {
    case ProblemStatus.Correct:
      return <span className="text-3xl text-green-500 transition-transform transform scale-100">✅</span>;
    case ProblemStatus.Incorrect:
      return <span className="text-3xl text-red-500 transition-transform transform scale-100">❌</span>;
    default:
      return <div className="w-8 h-8"></div>; // Placeholder for alignment
  }
};

const getInputBorderColor = (status: ProblemStatus): string => {
  switch (status) {
    case ProblemStatus.Correct:
      return 'border-green-500 focus:ring-green-300';
    case ProblemStatus.Incorrect:
      return 'border-red-500 focus:ring-red-300';
    default:
      return 'border-gray-300 focus:border-sky-500 focus:ring-sky-300';
  }
}

export const ProblemRow: React.FC<ProblemRowProps> = ({ problem, onAnswerChange, onCheckAnswer }) => {
  const borderColor = getInputBorderColor(problem.status);
  const lastNumberIndex = problem.numbers.length - 1;

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.03]">
        <div className="flex items-end gap-x-4">
            {/* Calculation Block */}
            <div className="font-mono text-3xl font-bold text-gray-800" style={{ minWidth: '90px' }}>
                <div className="flex flex-col items-end">
                    {problem.numbers.slice(0, lastNumberIndex).map((num, index) => (
                        <div key={index}>{num}</div>
                    ))}
                    
                    <div className="flex items-center w-full">
                        <span className="mr-auto">+</span>
                        <span>{problem.numbers[lastNumberIndex]}</span>
                    </div>
                </div>

                <div className="w-full mt-1 mb-2 border-b-4 border-gray-700"></div>

                <input
                  type="number"
                  value={problem.userAnswer}
                  onChange={(e) => onAnswerChange(problem.id, e.target.value)}
                  onBlur={() => onCheckAnswer(problem.id)}
                  className={`w-full text-center text-3xl font-mono p-1 border-2 rounded-lg transition-colors ${borderColor} focus:outline-none focus:ring-2`}
                  aria-label={`Answer for vertical sum of ${problem.numbers.join(', ')}`}
                />
            </div>
            
            {/* Feedback Icon */}
            <div className="pb-10">
                <FeedbackIcon status={problem.status} />
            </div>
        </div>
    </div>
  );
};
