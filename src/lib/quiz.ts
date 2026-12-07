import { ALPHABET, type AlphabetCard } from '../data/alphabet';

/**
 * Generador de preguntas en el cliente. Replica `getRandomQuiz()` del backend
 * (1 respuesta correcta + 3 distractores, orden aleatorio) sin depender de la red.
 */
export type QuestionKind = 'pronunciation' | 'letter' | 'listen';

export type Question = {
  card: AlphabetCard;
  kind: QuestionKind;
  prompt: string;
  options: string[];
};

export const QUESTION_SECONDS = 30;
export const CONTINUE_SECONDS = 15;

function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const KINDS: QuestionKind[] = ['pronunciation', 'letter', 'listen'];

function promptFor(card: AlphabetCard, kind: QuestionKind): string {
  switch (kind) {
    case 'pronunciation':
      return `¿Qué palabra se pronuncia «${card.pronunciation}»?`;
    case 'letter':
      return `¿Qué palabra corresponde a la letra ${card.letter}?`;
    case 'listen':
      return 'Escucha y elige la palabra correcta.';
  }
}

/** Devuelve una pregunta evitando repetir las tarjetas ya usadas en la ronda. */
export function nextQuestion(used: readonly number[]): { question: Question; used: number[] } {
  let pool = ALPHABET.filter(c => !used.includes(c.id));
  let nextUsed = [...used];
  if (pool.length === 0) {
    pool = ALPHABET;
    nextUsed = [];
  }
  const card = pool[Math.floor(Math.random() * pool.length)];
  const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
  const distractors = shuffle(ALPHABET.filter(c => c.id !== card.id)).slice(0, 3);
  return {
    question: {
      card,
      kind,
      prompt: promptFor(card, kind),
      options: shuffle([card.word, ...distractors.map(d => d.word)]),
    },
    used: [...nextUsed, card.id],
  };
}

export function streakMessage(streak: number): string {
  if (streak === 0) return '¡Sigue practicando!';
  if (streak < 5) return '¡Buen trabajo!';
  if (streak < 10) return '¡Impresionante!';
  return '¡Eres un experto!';
}
