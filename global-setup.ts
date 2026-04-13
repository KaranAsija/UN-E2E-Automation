import { chromium, FullConfig } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { properties, getCredentials } from './config/properties';

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();

  const context = await browser.newContext();
  const page = await context.newPage();

  const loginPage = new LoginPage(page);

  await loginPage.page.goto(properties.baseURL);

  const credentials = getCredentials();

  await loginPage.login(
    credentials.username,
    credentials.password
  );

  await page.waitForURL('**/dashboard');

  await context.storageState({
    path: 'playwright/.auth/user.json',
  });

  await browser.close();
}

export default globalSetup;