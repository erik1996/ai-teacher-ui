export type QuestionType =
  | 'multiple_choice'
  | 'fill_in_blanks'
  | 'sentence_ordering'
  | 'context_clues'
  | 'synonyms_antonyms'
  | 'odd_one_out';

export type QuestionCategory = 'grammar' | 'vocabulary';

export interface Question {
  id: number;
  type: QuestionType;
  category: QuestionCategory;
  question: string;
  // For multiple_choice questions
  options?: string[];
  // For sentence_ordering questions
  scrambled_words?: string[];
  // Focus areas for both grammar and vocabulary
  focus_grammar?: string[];
  focus_vocabulary?: string[];
}

export interface Answer {
  question_id: number;
  correct_answer: number | number[] | string[];
  explanation: string;
}

export interface EditableAnswer {
  correct_answer: number | number[] | string[];
  explanation: string;
}

export interface QuestionProps {
  question: Question;
  answer?: Answer;
  questionNumber: number;
  categoryColor: 'primary' | 'secondary';
  // Mode parameters
  editable?: boolean; // Allow user to edit questions
  view?: boolean; // Just view questions (default behavior)
  take?: boolean; // Allow user to interact and select answers
  showCorrectAnswer?: boolean; // Show correct answer
  // Callback for parent to get edited data
  onDataChange?: (data: any) => void;
}
