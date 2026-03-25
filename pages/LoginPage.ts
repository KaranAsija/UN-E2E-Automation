import { Page, Locator } from '@playwright/test';
export class LoginPage {
  page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly showPasswordIcon: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  constructor(page: Page) {
    this.page = page;
    // this.endpoint = process.env.BASE_URL;
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.showPasswordIcon = page.locator("//button[@type='button']");
    this.loginButton = page.locator('#login-btn');
    this.errorMessage = page.locator('.error-message');
  }
  async navigate(): Promise<void> {
    await this.page.goto('/');
  }
  async fillField(locator: Locator, value: string) {
    await locator.fill(value);
  }
  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }
  async fillPassword(pass: string): Promise<void> {
    await this.passwordInput.fill(pass);
  }
  async clickPasswordIcon(): Promise<void> {
    await this.showPasswordIcon.click();
  }
  async clickLoginBtn(): Promise<void> {
    await this.loginButton.click();
  }
  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginBtn();
  }
  async clickShowPassword(): Promise<void> {
    await this.showPasswordIcon.click();
  }
}
