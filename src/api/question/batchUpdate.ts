import { ApiMethodDeclaration } from '../types';

type UpdateQuestionRequest = {
  id: number;
  question: string;
  options?: string[];
  scrambled_words?: string[];
  correct_answer: number | number[] | string[];
  explanation: string;
};

type BatchUpdateQuestionsRequest = {
  questions: UpdateQuestionRequest[];
};

type BatchUpdateQuestionsResponseData = {
  updated_count: number;
  updated_questions: {
    id: number;
    question: string;
    options?: string[];
    scrambled_words?: string[];
    correct_answer: number | number[] | string[];
    explanation: string;
    updated_at: string;
  }[];
};

export const batchUpdateQuestions: ApiMethodDeclaration<
  BatchUpdateQuestionsRequest,
  BatchUpdateQuestionsResponseData
> = (data) => ({
  url: '/batch-update',
  method: 'PUT',
  data,
});
