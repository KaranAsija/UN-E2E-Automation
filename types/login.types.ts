export interface UserCredentials {
  username: string;
  password: string;
}
export interface LoginTestData {
  validUsers: UserCredentials[];
  invalidUsers: UserCredentials[];
}
