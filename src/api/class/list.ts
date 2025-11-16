import { ApiMethodDeclaration } from '../types';

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: number;
  phoneNumber: string;
  passwordHash: string;
  currentHashedRefreshToken: string;
  status: string;
  oneTimeToken: string;
  termsAndConditions: boolean;
  emailNotifications: boolean;
  createdAt: string;
  updatedAt: string;
};

type Class = {
  id: number;
  name: string;
  cefr_level: string;
  is_active: boolean;
  createdBy: User;
  managedBy: User;
  createdAt: string;
  updatedAt: string;
  studentCount: number;
};

type GetClassesQueryParams = {
  page?: number;
  limit?: number;
  cefr_level?: string;
  is_active?: boolean;
};

type GetClassesResponseData = {
  groups: Class[];
  total: number;
};

export const getClasses: ApiMethodDeclaration<
  GetClassesQueryParams,
  GetClassesResponseData
> = (params) => ({
  url: '/',
  method: 'GET',
  params,
});
