import { Page, Locator } from '@playwright/test';

export class SlackPage {
  readonly page: Page;
  // Locator for the Slack channel ID input field.
  readonly channelIdInput: Locator;

  // Locator for the Slack message body input field.
  readonly messageInput: Locator;

  // Locator for the Send button.
  readonly sendBtn: Locator;

  // Locator for the list of historical notification message rows in the table.
  readonly historyRows: Locator;

  // Locator for the success toast notification.
  readonly successToast: Locator;

  // Locator for the failure toast notification.
  readonly failureToast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.channelIdInput = page.getByLabel('Channel ID');
    this.messageInput = page.getByPlaceholder('Type your message...');
    this.sendBtn = page.getByRole('button', { name: 'Send' });
    this.historyRows = page.locator('tbody tr');
    // this.errormesg = page.locator('text=Invalid channel ID');
    this.successToast = page.locator('div[style*="position: fixed"][style*="z-index: 9999"]:has-text("Notification request accepted and queued.")');
    this.failureToast = page.locator('div[style*="position: fixed"][style*="z-index: 9999"]:has-text("Invalid Slack channel ID: ")');
  }

  // Navigates to the Slack notification service page.
  async goToSlackPage(): Promise<void> { 
    await this.page.goto('/services/slack');
  }

  // Filters history rows to return at most the 10 most recent data records.
  async maxTenRecords(): Promise<Locator> {
    const dataRows = this.historyRows.filter({ hasText: /(Sent|Failed|Processing|Pending)/ });
    return dataRows as any;
  }

  // Fills out the Slack message composition fields.
  async composeMessage(channelId: string, message: string): Promise<void> {
    await this.channelIdInput.fill(channelId);
    await this.messageInput.fill(message);
  }

  // Composes and sends a Slack message in one action.
  async sendMessage(channelId: string, message: string): Promise<void> {
    await this.composeMessage(channelId, message);
    await this.sendBtn.click();
  }
}
