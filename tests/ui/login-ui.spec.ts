import { test, expect } from '@playwright/test';
import { LoginData } from '../../test-data/ui/login-data';
import { PomManager } from '../../pages/PomManager';
import { LoginPage } from '../../pages/LoginPage';
import { properties, getCredentials } from '../../config/properties';
test.describe('Login Page test cases', () => {
  let loginPage!: LoginPage;
  test.beforeEach(async ({ page }) => {
    const pom = new PomManager(page);
    loginPage = pom.loginPage;
    await loginPage.navigateToUrl();
  });
  test('Verify page title is Universal Notifier and is accessible', async () => {
    await expect(loginPage.page, "Verify page title is 'Universal Notifier'").toHaveTitle('Universal Notifier');
    await expect(loginPage.page, 'Verify login page URL is correct').toHaveURL('/', {timeout: 5000});
  });
  test('Verify initially login button is disabled', async () => {
    await expect(loginPage.loginButton, 'Verify login button is visible on load').toBeVisible();
    await expect(loginPage.loginButton, 'Verify login button is disabled initially').toBeDisabled();
  });
  test('Verify login with valid credentials', async () => {
    await loginPage.login(getCredentials().username, getCredentials().password);
    await loginPage.page.waitForURL('/dashboard');
    await expect(loginPage.page, 'Verify user navigates to dashboard after successful login').toHaveURL('/dashboard', {timeout: 10000});
  });
  test('Verify login button remains disabled when only username is entered.', async () => {
    await loginPage.fillField(loginPage.usernameInput, LoginData.invalidUsers[0].username);
    await expect(loginPage.loginButton, 'Verify login button remains disabled with only username entered').toBeDisabled();
  });
  test('Verify login button remains diabled when only password is entered', async () => {
    await loginPage.fillField(loginPage.passwordInput, LoginData.invalidUsers[0].password);
    await expect(loginPage.loginButton, 'Verify login button remains disabled with only password entered').toBeDisabled();
  });
  test('Verify login button is enabled when both fields are non-empty', async () => {
    const user = LoginData.invalidUsers[0].username;
    const pass = LoginData.invalidUsers[0].password;
    await loginPage.fillField(loginPage.usernameInput, user);
    await loginPage.fillField(loginPage.passwordInput, pass);
    await expect(loginPage.loginButton, 'Verify login button is enabled when both fields are filled').toBeEnabled();
  });
  test('Verify login with invalid credentials', async () => {
    const username = LoginData.invalidUsers[1].username;
    const password = LoginData.invalidUsers[1].password;
    await loginPage.login(username, password);
    await expect(loginPage.errorMessage, 'Verify error message appears for invalid credentials').toHaveText('Invalid username or password');
  });
  test('Verify that login is not allowed with whitespaces value', async () => {
    const user = LoginData.invalidUsers[2].username;
    const pass = LoginData.invalidUsers[2].password;
    await loginPage.login(user, pass);
    await expect(loginPage.errorMessage, 'Verify error message appears for whitespace credentials').toHaveText('Invalid username or password');
  });
  test('Verify that password is masked', async () => {
    const user = LoginData.invalidUsers[2].username;
    const pass = LoginData.invalidUsers[2].password;
    await loginPage.fillField(loginPage.usernameInput, user);
    await loginPage.fillField(loginPage.passwordInput, pass);
    await expect(loginPage.passwordInput, 'Verify password field is masked by default').toHaveAttribute('type', 'password');
  });
  test('Verify show password icon makes the password unmasked', async () => {
    const username = LoginData.invalidUsers[1].username;
    const password = LoginData.invalidUsers[1].password;
    await loginPage.fillField(loginPage.usernameInput, username);
    await loginPage.fillField(loginPage.passwordInput, password);
    await loginPage.clickShowPassword();
    await expect(loginPage.passwordInput, 'Verify password becomes visible after clicking show password icon').toHaveAttribute('type', 'text');
  });
});
