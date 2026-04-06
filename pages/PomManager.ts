import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { SlackPage } from './SlackPage';

// Page Object Model (POM) Manager to centralize the instantiation of all page objects.
// This class provides a single point of access to various page classes, ensuring that the 
// same page instance is used across tests if needed.
export class PomManager {
  // The Playwright page instance.
  page: Page;

  // The Login page object.
  readonly loginPage: LoginPage;

  // The Slack service page object.
  readonly slackPage: SlackPage;
  //   readonly emailPage: EmailPage;
  //   readonly dashboardPage: DashboardPage;

  // Initializes the PomManager and its associated page objects.
  constructor(page: Page) {
    this.page = page;
    // LoginPage class object
    this.loginPage = new LoginPage(page);
    // SlackPage class object
    this.slackPage = new SlackPage(page);
    // this.emailPage = new EmailPage(page);
    // this.dashboardPage = new DashboardPage(page);
  }
}
