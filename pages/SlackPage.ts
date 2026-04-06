import { Page, Locator } from '@playwright/test';

export class SlackPage {
  readonly page: Page;
  readonly channelIdInput: Locator;
  readonly messageInput: Locator;
  readonly sendBtn: Locator;
  readonly historyRows: Locator;
  readonly successToast: Locator;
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

  async goto(): Promise<void> { 
    await this.page.goto('/services/slack');
  }

  async maxTenRecords(): Promise<Locator> {
    const dataRows = this.historyRows.filter({ hasText: /(Sent|Failed|Processing|Pending)/ });
    return dataRows as any;
  }

  async composeMessage(channelId: string, message: string): Promise<void> {
    await this.channelIdInput.fill(channelId);
    await this.messageInput.fill(message);
  }

  async sendMessage(channelId: string, message: string): Promise<void> {
    await this.composeMessage(channelId, message);
    await this.sendBtn.click();
  }
}
