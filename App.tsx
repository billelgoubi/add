
import React, { useState, useEffect, useCallback } from 'react';
import { Problem, ProblemStatus } from './types';
import { ProblemRow } from './components/ProblemRow';

const MAX_NUMBER = 20;
const NUM_PROBLEMS = 10;

const App: React.FC = () => {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [score, setScore] = useState(0);

  const generateProblems = useCallback(() => {
    const newProblems: Problem[] = [];
    for (let i = 0; i < NUM_PROBLEMS; i++) {
      const numCount = Math.random() > 0.4 ? 2 : 3; // 60% chance for 2 numbers, 40% for 3
      const numbers = Array.from({ length: numCount }, () => Math.floor(Math.random() * MAX_NUMBER) + 1);
      const answer = numbers.reduce((sum, num) => sum + num, 0);
      newProblems.push({
        id: i,
        numbers,
        answer,
        userAnswer: '',
        status: ProblemStatus.Unanswered,
      });
    }
    setProblems(newProblems);
  }, []);

  useEffect(() => {
    generateProblems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const newScore = problems.filter(p => p.status === ProblemStatus.Correct).length;
    setScore(newScore);
  }, [problems]);

  const handleAnswerChange = (id: number, value: string) => {
    setProblems(prevProblems =>
      prevProblems.map(p =>
        p.id === id ? { ...p, userAnswer: value, status: ProblemStatus.Unanswered } : p
      )
    );
  };

  const checkAnswer = (id: number) => {
    setProblems(prevProblems =>
      prevProblems.map(p => {
        if (p.id === id) {
          if (p.userAnswer === '') {
            return { ...p, status: ProblemStatus.Unanswered };
          }
          const isCorrect = parseInt(p.userAnswer, 10) === p.answer;
          return {
            ...p,
            status: isCorrect ? ProblemStatus.Correct : ProblemStatus.Incorrect,
          };
        }
        return p;
      })
    );
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-sky-700 mb-2">لعبة الجمع الممتعة</h1>
          <p className="text-lg text-gray-600">اجمع الأرقام واكتب الإجابة الصحيحة!</p>
        </header>

        <main className="bg-white/70 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-lg border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={generateProblems}
              className="px-6 py-3 bg-green-500 text-white font-bold rounded-xl shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition-transform transform hover:scale-105"
            >
              مسائل جديدة
            </button>
            <div className="text-xl font-bold bg-amber-300 text-amber-800 px-4 py-2 rounded-lg shadow-sm">
              النتيجة: {score} / {NUM_PROBLEMS}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-items-center">
            {problems.map(problem => (
              <ProblemRow
                key={problem.id}
                problem={problem}
                onAnswerChange={handleAnswerChange}
                onCheckAnswer={checkAnswer}
              />
            ))}
          </div>
        </main>
        
        <footer className="text-center mt-8 text-gray-500">
          <p>صنع بحب للأبطال الصغار 🚀</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
