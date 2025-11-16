import { ApiMethodDeclaration } from '../types';

type Question = {
  id: number;
  type:
    | 'multiple_choice'
    | 'fill_in_blanks'
    | 'sentence_ordering'
    | 'context_clues'
    | 'synonyms_antonyms'
    | 'odd_one_out';
  category: 'grammar' | 'vocabulary';
  question: string;
  options?: string[];
  focus_grammar?: string[];
  focus_vocabulary?: string[];
  scrambled_words?: string[];
};

type Answer = {
  question_id: number;
  correct_answer: number | number[] | string[];
  explanation: string;
};

type AssignmentDetails = {
  id: number;
  name: string;
  cefr_level: string;
  focus_areas: {
    grammar?: string[];
    vocabulary?: string[];
  };
  questions: {
    grammar?: Question[];
    vocabulary?: Question[];
  };
  answers: {
    grammar?: Answer[];
    vocabulary?: Answer[];
  };
  question_counts: {
    grammar?: number;
    vocabulary?: number;
  };
  created_at: string;
};

type GetAssignmentDetailsResponseData = AssignmentDetails;

export const getAssignmentDetails: ApiMethodDeclaration<
  { id: number },
  GetAssignmentDetailsResponseData
> = ({ id }) => ({
  url: `/${id}`,
  method: 'GET',
});
