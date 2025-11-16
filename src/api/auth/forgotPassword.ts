import { ApiMethodDeclaration } from '../types';

type ParamsData = { email: string };

type ResponseData = undefined;

export const forgotPassword: ApiMethodDeclaration<ParamsData, ResponseData> = (
  data
) => ({
  url: `/forgot-password`,
  method: 'POST',
  data,
});
