import axios, { AxiosRequestConfig } from 'axios';
import { TokenManager } from '../utils/tokenManager';
import {
  Api,
  ApiDeclaration,
  RequestConfig,
  Transport,
  TransportConfig,
} from './types';

export function initApi<T>(
  apiDeclaration: ApiDeclaration<T>,
  extender: AxiosRequestConfig = {},
  transport: Transport = axios
) {
  const api = {} as Api<T>;

  (Object.keys(apiDeclaration) as Array<keyof ApiDeclaration<T>>).forEach(
    (key) => {
      (api as any)[key] = async function (
        params: unknown,
        transportConfig?: TransportConfig
      ) {
        const apiFn = apiDeclaration[key];
        if (typeof apiFn !== 'function') {
          throw new Error(
            `API declaration for key "${String(key)}" is not a function`
          );
        }
        const isAuthEndpoint = extender.baseURL?.includes('/auth');

        let token = TokenManager.getToken();

        if (!isAuthEndpoint) {
          try {
            token = await TokenManager.refreshTokenIfNeeded();

            if (!token) {
              console.log('Token refresh failed, redirecting to login');
              TokenManager.clearTokens();
              window.location.href = '/';
              return Promise.reject(new Error('Authentication failed'));
            }
          } catch (error) {
            console.error('Token refresh error:', error);
            TokenManager.clearTokens();
            window.location.href = '/';
            return Promise.reject(new Error('Authentication failed'));
          }
        }

        let requestConfig: RequestConfig = apiFn(params);
        const headers = requestConfig.headers;

        requestConfig = Object.assign(
          {},
          extender,
          {
            ...requestConfig,
            headers: {
              ...headers,
              ...(token &&
                !isAuthEndpoint && {
                  Authorization: `Bearer ${token}`,
                }),
            },
          },
          transportConfig
        );

        try {
          return await transport(requestConfig);
        } catch (error: any) {
          if (error.response?.status === 401 && !isAuthEndpoint) {
            console.log('Received 401, attempting token refresh...');

            try {
              const newToken = await TokenManager.forceRefresh();

              if (newToken) {
                console.log('Token refreshed successfully, retrying request');

                requestConfig.headers = {
                  ...requestConfig.headers,
                  Authorization: `Bearer ${newToken}`,
                };
                return await transport(requestConfig);
              }
            } catch (refreshError) {
              console.error('Token refresh failed on 401:', refreshError);
            }

            console.log(
              'Token refresh failed, clearing tokens and redirecting'
            );
            TokenManager.clearTokens();
            window.location.href = '/';
            return Promise.reject(new Error('Authentication failed'));
          }

          throw error;
        }
      };
    }
  );

  return api;
}
