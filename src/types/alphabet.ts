export type AlphabetCard = {
  id: number;
  text: string;
  pronunciation: string;
  audioUrl: string;
  imageUrl: string;
};

export type QuizQuestion = {
  id: number;
  question: string;
  imageUrl: string;
  options: string[];
  correctAnswer: string;
};
