import { chromium, FullConfig } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { properties, getCredentials } from './config/properties';

async function globalSetup(config: FullConfig) {
    const isApiOnlyRun =
        process.argv.includes('--project=api-tests') &&
        !process.argv.includes('--project=ui-chromium') &&
        !process.argv.includes('--project=ui-firefox') &&
        !process.argv.includes('--project=ui-webkit');

    if (isApiOnlyRun) {
        console.log('Skipping global setup for API tests');
        return;
    }
    console.log('Running setup for ui tests');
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
        path: 'storageState.json',
    });

    await browser.close();
}

export default globalSetup;