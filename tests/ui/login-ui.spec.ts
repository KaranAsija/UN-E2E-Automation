import { test, expect } from '@playwright/test';
import { LoginData } from '../../test-data/ui/LoginData';
import { PomManager } from '../../pages/PomManager';
import { LoginPage } from '../../pages/LoginPage';
import { properties } from '../../config/properties';
test.describe('Login Page test cases', () => {
  let loginPage!: LoginPage;
  test.beforeEach(async ({ page }) => {
    const pom = new PomManager(page);
    loginPage = pom.loginPage;
    await loginPage.navigate();
  });
  test('Verify page title is Universal Notifier and is accessible', async () => {
    await expect(loginPage.page).toHaveTitle('Universal Notifier');
    await expect(loginPage.page).toHaveURL('/');
  });
  test('Verify initially login button is disabled', async () => {
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.loginButton).toBeDisabled();
  });
  test('Verify login with valid credentials', async () => {
    await loginPage.fillField(loginPage.usernameInput, properties.credentials.username);
    await loginPage.fillField(loginPage.passwordInput, properties.credentials.password);
    await loginPage.clickLoginBtn();
    await loginPage.page.waitForURL('/dashboard');
    await expect(loginPage.page).toHaveURL('/dashboard');
  });
  test('Verify login button remains disabled when only username is entered.', async () => {
    await loginPage.fillField(loginPage.usernameInput, LoginData.invalidUsers[0].username);
    await expect(loginPage.loginButton).toBeDisabled();
  });
  test('Verify login button remains diabled when only password is entered', async () => {
    await loginPage.fillField(loginPage.passwordInput, LoginData.invalidUsers[0].password);
    await expect(loginPage.loginButton).toBeDisabled();
  });
  test('Verify login button is enabled when both fields are non-empty', async () => {
    const user = LoginData.invalidUsers[0].username;
    const pass = LoginData.invalidUsers[0].password;
    await loginPage.fillField(loginPage.usernameInput, user);
    await loginPage.fillField(loginPage.passwordInput, pass);
    await expect(loginPage.loginButton).toBeEnabled();
  });
  test('Verify login with invalid credentials', async () => {
    const username = LoginData.invalidUsers[1].username;
    const password = LoginData.invalidUsers[1].password;
    await loginPage.fillField(loginPage.usernameInput, username);
    await loginPage.fillField(loginPage.passwordInput, password);
    await loginPage.clickLoginBtn();
    await expect(loginPage.errorMessage).toHaveText('Invalid username or password');
  });
  test('Verify that login is not allowed with whitespaces value', async () => {
    const user = LoginData.invalidUsers[2].username;
    const pass = LoginData.invalidUsers[2].password;
    await loginPage.fillField(loginPage.usernameInput, user);
    await loginPage.fillField(loginPage.passwordInput, pass);
    await loginPage.clickLoginBtn();
    await expect(loginPage.errorMessage).toHaveText('Invalid username or password');
  });
  test('Verify that password is masked', async () => {
    const user = LoginData.invalidUsers[2].username;
    const pass = LoginData.invalidUsers[2].password;
    await loginPage.fillField(loginPage.usernameInput, user);
    await loginPage.fillField(loginPage.passwordInput, pass);
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });
  test('Verify show password icon makes the password unmasked', async () => {
    const username = LoginData.invalidUsers[1].username;
    const password = LoginData.invalidUsers[1].password;
    await loginPage.fillField(loginPage.usernameInput, username);
    await loginPage.fillField(loginPage.passwordInput, password);
    await loginPage.clickShowPassword();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
  });
});
