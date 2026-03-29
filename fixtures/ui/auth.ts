import { test as base, Page, expect as baseExpect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

type AuthFixtures = {
  page: Page;
};

export const test = base.extend<AuthFixtures>({
  page: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    // Assuming LoginPage has `navigateToUrl` mapped to `/` 
    await loginPage.navigateToUrl();
    await loginPage.login(process.env.USERNAME as string, process.env.PASSWORD as string);
    await page.waitForURL('**/dashboard');
    await use(page);
  },
});

export const expect = baseExpect;
