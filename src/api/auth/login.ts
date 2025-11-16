import { ApiMethodDeclaration } from '../types';

type ParamsData = { email: string; password: string };

type ResponseData = {
  accessToken: string;
  refreshToken: string;
};

export const login: ApiMethodDeclaration<ParamsData, ResponseData> = (
  data
) => ({
  url: `/login`,
  method: 'POST',
  data,
});
