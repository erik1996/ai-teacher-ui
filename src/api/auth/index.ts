import { forgotPassword } from './forgotPassword';
import { login } from './login';
import { refreshToken } from './refreshToken';
import { register } from './register';
import { setPassword } from './setPassword';

export const auth = {
  login,
  register,
  refreshToken,
  forgotPassword,
  setPassword,
};
