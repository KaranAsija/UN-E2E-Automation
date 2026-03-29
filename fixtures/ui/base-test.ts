import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { getCredentials } from '../../config/properties';
import { AuthFixture } from '../../types/fixtures-types';

export const test = base.extend<AuthFixture>({
  authPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToUrl();
    await loginPage.login(getCredentials().username, getCredentials().password);
    await loginPage.page.waitForURL('**/dashboard');
    await use(page);
  },
});

export const expect = test.expect;
