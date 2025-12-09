
export enum ProblemStatus {
  Unanswered = 'UNANSWERED',
  Correct = 'CORRECT',
  Incorrect = 'INCORRECT',
}

export interface Problem {
  id: number;
  numbers: number[];
  answer: number;
  userAnswer: string;
  status: ProblemStatus;
}
