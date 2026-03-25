import { LoginTestData } from '../../types/login.types';
export const LoginData: LoginTestData = {
  invalidUsers: [
    {
      username: 'karan',
      password: 'wrongPass',
    },
    {
      username: 'wrongUser',
      password: 'Valid@123',
    },
    {
      username: '   ',
      password: '   ',
    },
    {
      username: 'INVALID',
      password: 'INVALID',
    },
  ],
};
