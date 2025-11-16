import { ApiMethodDeclaration } from '../types';

type GetAssignmentsQueryParams = {
  page?: number;
  limit?: number;
  cefrLevel?: string;
  focusArea?: string;
  search?: string;
};

type Assignment = {
  id: number;
  name: string;
  cefr_level: string;
  focus_areas: {
    grammar?: string[];
    vocabulary?: string[];
  };
  question_counts: {
    grammar?: number;
    vocabulary?: number;
  };
  created_at: string;
};

type GetAssignmentsResponseData = {
  assignments: Assignment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
};

export const getAssignments: ApiMethodDeclaration<
  GetAssignmentsQueryParams,
  GetAssignmentsResponseData
> = (params) => ({
  url: `/`,
  method: 'GET',
  params,
});
