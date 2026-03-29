// These comments are in future scope
import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { SlackPage } from './SlackPage';
// import { EmailPage } from './EmailPage';
// import { DashboardPage } from './DashboardPage';

export class PomManager {
  page: Page;
  readonly loginPage: LoginPage;
  readonly slackPage: SlackPage;
  //   readonly emailPage: EmailPage;
  //   readonly dashboardPage: DashboardPage;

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
