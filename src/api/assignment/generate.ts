import { ApiMethodDeclaration } from '../types';

type GenerateCategory = {
  name: string;
  focusAreas: string[];
  questionsCount: number;
  complexity: number;
};

type GenerateRequestData = {
  name: string;
  cefrLevel: string;
  categories: GenerateCategory[];
  instructions: string;
};

type GenerateResponseData = {
  assignmentId: string;
  status: string;
  message: string;
};

export const generate: ApiMethodDeclaration<
  GenerateRequestData,
  GenerateResponseData
> = (data) => ({
  url: `/generate`,
  method: 'POST',
  data,
});
