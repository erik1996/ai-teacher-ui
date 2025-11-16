import { ApiMethodDeclaration } from '../types';

type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

type CreateClassRequest = {
  name: string;
  cefr_level: CEFRLevel;
  description?: string;
};

type CreateClassResponseData = {
  id: number;
  name: string;
  description: string;
  cefr_level: CEFRLevel;
  students_count: number;
  assignments_count: number;
  created_at: string;
  updated_at: string;
};

export const createClass: ApiMethodDeclaration<
  CreateClassRequest,
  CreateClassResponseData
> = (data) => ({
  url: '/',
  method: 'POST',
  data,
});
