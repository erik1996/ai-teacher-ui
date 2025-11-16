import { ApiMethodDeclaration } from '../types';

type RegisterTeacherData = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  termsAndConditions: boolean;
  emailNotifications: boolean;
};

type ResponseData = {
  message: string;
  userId?: string;
};

export const register: ApiMethodDeclaration<
  RegisterTeacherData,
  ResponseData
> = (data) => ({
  url: `/register/teacher`,
  method: 'POST',
  data,
});
