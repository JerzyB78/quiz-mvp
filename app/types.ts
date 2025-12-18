export interface Answer {
  id: string;
  text: string;
  points: number;
}

export interface Question {
  id: string;
  text: string;
  answers: Answer[];
}

export interface QuizResult {
  totalPoints: number;
  category: string;
  description: string;
}

