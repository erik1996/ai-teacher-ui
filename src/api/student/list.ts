import { ApiMethodDeclaration } from '../types';

type Student = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  status: 'invited' | 'registered' | 'active' | 'suspended' | 'deleted';
  createdAt: string;
  updatedAt: string;
};

type GetStudentsQueryParams = {
  page?: number;
  limit?: number;
  group_id?: number;
  status?: 'invited' | 'registered' | 'active' | 'suspended' | 'deleted';
  search?: string;
  is_active?: boolean;
};

type GetStudentsResponseData = {
  students: Student[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
};

export const getStudents: ApiMethodDeclaration<
  GetStudentsQueryParams,
  GetStudentsResponseData
> = (params) => ({
  url: '/students',
  method: 'GET',
  params,
});
