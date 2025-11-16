const API_HOST = (import.meta as any).env.VITE_API_HOST;

import { assignment } from './assignment';
import { auth } from './auth';
import { classApi } from './class';
import { initApi } from './init-api';
import { question } from './question';
import { studentApi } from './student';

export const api = {
  auth: initApi(auth, {
    baseURL: `${API_HOST}/auth`,
  }),
  assignment: initApi(assignment, {
    baseURL: `${API_HOST}/assignment`,
  }),
  question: initApi(question, {
    baseURL: `${API_HOST}/question`,
  }),
  class: initApi(classApi, {
    baseURL: `${API_HOST}/group`,
  }),
  student: initApi(studentApi, {
    baseURL: `${API_HOST}/user`,
  }),
};
