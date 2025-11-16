import { ApiMethodDeclaration } from '../types';

type ParamsData = { refreshToken: string };

type ResponseData = {
  accessToken: string;
  refreshToken: string;
};

export const refreshToken: ApiMethodDeclaration<ParamsData, ResponseData> = (
  data
) => ({
  url: `/refresh`,
  method: 'POST',
  data,
});
