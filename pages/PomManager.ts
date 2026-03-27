// These comments are in future scope
import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
// import { EmailPage } from './EmailPage';
// import { SlackPage } from './SlackPage';
// import { DashboardPage } from './DashboardPage';

export class PomManager {
  page: Page;
  readonly loginPage: LoginPage;
  //   readonly emailPage: EmailPage;
  //   readonly slackPage: SlackPage;
  //   readonly dashboardPage: DashboardPage;

  constructor(page: Page) {
    this.page = page;
    // LoginPage class object
    this.loginPage = new LoginPage(page);
    // this.emailPage = new EmailPage(page);
    // this.slackPage = new SlackPage(page);
    // this.dashboardPage = new DashboardPage(page);
  }
}
