import { test as base, APIRequestContext } from '@playwright/test';
import { getCredentials } from '../../config/properties';
import { Fixtures } from '../../types/email-api-types';


export const test = base.extend<Fixtures>({
  accessToken: async ({ request }, use) => {

    const response = await request.post('/login', {
      data: getCredentials()
    });

    const body = await response.json();

    const token = body.data.accessToken;

    await use(token);

  }
});

export { expect } from '@playwright/test';
