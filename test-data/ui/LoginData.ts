import { LoginTestData } from '../../types/login.types';
export const LoginData: LoginTestData = {
  validUsers: [
    {
      username: 'validUser',
      password: 'Valid@123',
    },
    {
      username: 'adminUser',
      password: 'Admin@123',
    },
  ],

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
