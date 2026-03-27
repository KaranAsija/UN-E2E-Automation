import { LoginTestData } from '../../types/login.types';
export const LoginData: LoginTestData = {
  invalidUsers: [
    {
      username: 'invalid-user',
      password: 'invalid-password',
    },
    {
      username: 'wrong-user',
      password: 'placeholder-password',
    },
    {
      username: '   ',
      password: '   ',
    },
    {
      username: 'dummy-user',
      password: 'dummy-password', 
    },
  ],
};
