import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { getCredentials, properties } from '../config/properties';

export async function ensureAuthenticated(page: Page) {
  const url = new URL(page.url());

  if (url.pathname === '/') {
    const loginPage = new LoginPage(page);

    const credentials = getCredentials();

    await loginPage.login(
      credentials.username,
      credentials.password
    );

    await page.waitForURL('**/dashboard');

    // persist refreshed token
    await page.context().storageState({
      path: './storageState.json'
    });
  }
}