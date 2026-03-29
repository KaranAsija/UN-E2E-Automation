import { Page, Locator } from '@playwright/test';
import { EmailPayload } from '../types/email-types';
import { ensureAuthenticated } from '../utils/auth-helper';
export class EmailPage {
  page: Page;
  // input fields
  readonly fromInput: Locator;
  readonly toInput: Locator;
  readonly ccInput: Locator;
  readonly bccInput: Locator;
  readonly subjectInput: Locator;
  readonly bodyInput: Locator;
  readonly sendButton: Locator;

  // tabs
  readonly previewTab: Locator;
  readonly editorTab: Locator;
  readonly preview: Locator;

  // toolbar locators
  readonly boldButton: Locator;
  readonly italicButton: Locator;
  readonly underlineButton: Locator;
  readonly bulletListButton: Locator;
  readonly numberListButton: Locator;

  // attachments
  readonly attachFileButton: Locator;
  readonly removeFileButton: Locator;
  readonly attachedFiles: Locator;

  // toast
  readonly successToast: Locator;
  readonly failureToast: Locator;
  readonly maxFileFailureToast: Locator;
  readonly invalidSizeFailureToast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fromInput = page.locator('#from');
    this.toInput = page.locator('#to');
    this.ccInput = page.locator('#cc');
    this.bccInput = page.locator('#bcc');
    this.subjectInput = page.locator('#subject');
    this.bodyInput = page.locator('.ProseMirror');
    this.sendButton = page.getByRole('button', {name: 'Send'});

    //tabs
    this.previewTab = page.getByRole('button', { name: 'Preview' });
    this.editorTab = page.getByRole('button', { name: 'Editor' });
    this.preview = page.locator("//body/div[@id='root']/div[@class='MuiBox-root css-1yeiifd']/main[@class='MuiBox-root css-3jidbx']/div/div/div[2]/div[1]");

    //toolbar locators
    this.boldButton = page.getByRole('button', { name: 'B' });
    this.italicButton = page.getByRole('button', { name: 'I' });
    this.underlineButton = page.getByRole('button', { name: 'U' });
    this.bulletListButton = page.locator('button', { hasText: '• List' });
    this.numberListButton = page.locator('button', { hasText: '1. List' });

    // attachments
    this.attachFileButton = page.locator('.attach-btn');
    this.removeFileButton = page.locator('.remove-btn');
    this.attachedFiles = page.locator('.attach-item');
    //toast
    this.successToast = page.locator(
      'div[style*="position: fixed"][style*="z-index: 9999"]:has-text("Notification request accepted and queued.")'
    );
    this.failureToast = page.locator(
      'div[style*="position: fixed"][style*="z-index: 9999"]:has-text("FileName is not valid")'
    );
    this.maxFileFailureToast = page.locator(
      'div[style*="position: fixed"][style*="z-index: 9999"]:has-text("Attachments can\'t exceed 10.")'
    );
    this.invalidSizeFailureToast = page.locator(
      'div[style*="position: fixed"][style*="z-index: 9999"]:has-text("Failed to upload attachments")'
    );
  }
  //navigate to email page
  async navigateToEmailPage(): Promise<void> {
    await this.page.goto('/services/email-editor');
    await ensureAuthenticated(this.page);
    await this.page.waitForURL('/services/email-editor');
  }

  async clickSendButton() {
    await this.sendButton.click();
  }
  // fill input fields
  async fillField(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }
  async sendEmail(payload: EmailPayload): Promise<void> {
    await this.composeEmail(payload);
    await this.clickSendButton();
  };
  
  async composeEmail(payload: EmailPayload) {
    const { from, to, cc, bcc, subject, body, attachments } = payload;
    if (from !== undefined) {
      await this.fillField(this.fromInput, from);
    }
    if (to !== undefined) {
      await this.fillField(this.toInput, to);
    }
    if (cc !== undefined) {
      await this.fillField(this.ccInput, cc);
    }
    if (bcc !== undefined) {
      await this.fillField(this.bccInput, bcc);
    }
    if (subject !== undefined) {
      await this.fillField(this.subjectInput, subject);
    }
    if (body !== undefined) {
      await this.fillField(this.bodyInput, body);
    }
    if(attachments !== undefined) {
      await this.uploadFiles(attachments);
    }
  }
  async clickPreviewTab(): Promise<void> {
    await this.previewTab.click();
  }
  async clickEditorTab(): Promise<void> {
    await this.editorTab.click();
  }
  async uploadFiles(filePaths: string[]): Promise<void>{
    await this.attachFileButton.setInputFiles(filePaths);
  }
  async removeAttachedFiles(fileIndexes: number[]): Promise<void> {
    const sortedIndexes = [...fileIndexes].sort((a, b) => b - a);
    for (const index of sortedIndexes) {
      await this.removeFileButton.nth(index).click();
    }
  }
}
