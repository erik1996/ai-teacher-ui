import { ApiMethodDeclaration } from '../types';

type ParamsData = {
  email: string;
  token: string;
  newPassword: string;
};

type ResponseData = undefined;

export const setPassword: ApiMethodDeclaration<ParamsData, ResponseData> = (
  data
) => ({
  url: `/set-password`,
  method: 'POST',
  data,
});
