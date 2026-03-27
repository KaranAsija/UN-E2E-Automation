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
    //username input locator
    this.usernameInput = page.getByTestId("username-input");
    //password input locator
    this.passwordInput = page.getByTestId("password-input");
    //show password toggle button locator
    this.showPasswordIcon = page.getByRole('button', {name: 'Show Password'});
    //login button locator
    this.loginButton = page.locator('#login-btn');
    //error message container locator
    this.errorMessage = page.locator('.error-message');
  }
  // Navigates to application login page URL
  async navigateToUrl(): Promise<void> {
    await this.page.goto('/');
  }
  // Fills provided value into specified input field locator
  async fillField(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }
  // Clicks login button to submit login form
  async clickLoginBtn(): Promise<void> {
    await this.loginButton.click();
  }
  // Performs login action using username and password
  async login(username: string, password: string): Promise<void> {
    await this.fillField(this.usernameInput, username);
    await this.fillField(this.passwordInput,password);
    await this.clickLoginBtn();
  }
  // Clicks show password icon to toggle password visibility
  async clickShowPassword(): Promise<void> {
    await this.showPasswordIcon.click();
  }
}
