
export interface Quote {
  id: number;
  text: string;
  author: string;
  work: string;
  style: string;
  period: string;
  movement: string;
}

export interface QuizState {
  currentQuoteIndex: number;
  score: number;
  isAnswered: boolean;
  selectedAuthor: string | null;
  history: { quoteId: number; correct: boolean }[];
  isFinished: boolean;
}
