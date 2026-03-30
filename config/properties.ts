import dotenv from 'dotenv';

dotenv.config();

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export const properties = {
  baseURL: requireEnv('BASE_URL'),
  apiBaseURL: requireEnv('API_URL'),
  clientId: requireEnv('CLIENT_ID')
};
export function getCredentials() {
return {
username: requireEnv('USERNAME'),
password: requireEnv('PASSWORD'),
};
}
