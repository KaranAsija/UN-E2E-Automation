import dotenv from 'dotenv';

dotenv.config();

export function requireEnv(name: string): string {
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
export function getSlackConfig() {
return {
validChannelId1: requireEnv('VALID_CHANNEL_ID1'),
validChannelId2: requireEnv('VALID_CHANNEL_ID2'),
};
}
export function getEmailConfig() {
  return {
    primaryEmail: requireEnv('TEST_EMAIL_PRIMARY'),
    secondaryEmail: requireEnv('TEST_EMAIL_SECONDARY'),
  };
}
