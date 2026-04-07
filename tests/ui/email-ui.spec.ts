import { test, expect } from '@playwright/test';
import { EmailPage } from '../../pages/EmailPage';
import { PomManager } from '../../pages/PomManager';
import { EmailData } from '../../test-data/ui/email-data'

test.describe('Email Page', () => {
  let emailPage!: EmailPage;

  test.beforeEach(async ({ page }) => {
    const pom = new PomManager(page);
    emailPage = pom.emailPage;
    await emailPage.navigateToEmailPage();
  });

  test.describe('Email Page - Navigation & UI', () => {
    test('Verify that email page is accessible', async () => {
      await expect(emailPage.page, 'Email page should navigate successfully to /services/email-editor').toHaveURL('/services/email-editor');
    });

    test('Verify that all email fields are visible', async () => {
      await expect(emailPage.fromInput, '"from" editor should be visible').toBeVisible();
      await expect(emailPage.toInput, '"to" editor should be visible').toBeVisible();
      await expect(emailPage.ccInput, '"Cc" editor should be visible').toBeVisible();
      await expect(emailPage.bccInput, '"Bcc" editor should be visible').toBeVisible();
      await expect(emailPage.subjectInput, '"Subject" editor should be visible').toBeVisible();
      await expect(emailPage.bodyInput, '"Body" editor should be visible').toBeVisible();
    });

    test.only('Verify user can switch between preview and editor tab', async () => {
      await emailPage.clickPreviewTab();
      await expect(emailPage.preview, 'Preview panel should be visible after clicking preview tab').toBeVisible();
      await emailPage.clickEditorTab();
      await expect(emailPage.editor, 'Editor panel should be visible after clicking editor tab').toBeVisible();
    });
  });

  test.describe('Email Page - Send Functionality', () => {
    test('Verify that email is sent with all field populated', async () => {
      await emailPage.sendEmail(EmailData.payloads.valid[0]);
      await expect(emailPage.successToast, 'Success toast should appear after sending email with all fields populated').toBeVisible({ timeout: 5000 });
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, { timeout: 5000 });
    });

    test('Verify that email is sent successfully with only required fields', async () => {
      await emailPage.sendEmail(EmailData.payloads.valid[1]);
      await expect(emailPage.successToast, 'Success toast should appear after sending email with required fields only').toBeVisible({ timeout: 5000 });
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, { timeout: 5000 });
    });

    test('Verify email is sent successfully for multiple recipients', async () => {
      await emailPage.sendEmail(EmailData.payloads.valid[2]);
      await expect(emailPage.successToast, 'Success toast should appear after sending email to multiple recipients').toBeVisible({ timeout: 5000 });
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, { timeout: 5000 });
    });

    test('Verify email is sent successfully for multiple cc recipients', async () => {
      await emailPage.sendEmail(EmailData.payloads.valid[3]);
      await expect(emailPage.successToast, 'Success toast should appear after sending email with multiple CC recipients').toBeVisible({ timeout: 5000 });
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, { timeout: 5000 });
    });
  });

  test.describe('Email Page - Validations', () => {
    test('Verify user cannot send email with subject longer than 255 characters', async () => {
      await emailPage.composeEmail(EmailData.payloads.invalid[0]);
      await expect(emailPage.sendButton, 'Send button should be disabled when subject exceeds 255 characters').toBeDisabled();
    });

    test('Verify that if any required field is not filled then the send button should be disabled', async () => {
      await emailPage.composeEmail(EmailData.payloads.invalid[1]);
      await expect(emailPage.sendButton, 'Send button should be disabled when required fields are missing').toBeDisabled();
    });

    test('Verify send button is disabled for invalid email format', async () => {
      await emailPage.composeEmail(EmailData.payloads.invalidEmailFormat[1]);
      await expect(emailPage.sendButton, 'Send button should be disabled when email format is invalid').toBeDisabled();
    });
  });

  test.describe('Email Page - Attachments', () => {
    test('Verify user can attach single valid file', async () => {
      await emailPage.composeEmail({
        ...EmailData.payloads.valid[1],
        attachments: [EmailData.attachments.single.validFile]
    });
      await expect(emailPage.attachedFiles, 'Exactly one attachment should be uploaded successfully').toHaveCount(1);
    });

    test('Verify user can attach multiple files', async () => {
      const files = EmailData.attachments.multiple.validFiles;
      await emailPage.composeEmail({
        ...EmailData.payloads.valid[1],
        attachments: files
    });
      await expect(emailPage.attachedFiles, 'All selected attachments should be uploaded successfully').toHaveCount(files.length);
    });

    test('Verify user can remove attached file', async () => {
      const files = EmailData.attachments.multiple.validFiles;
      const removeFiles = [0];
      await emailPage.composeEmail({
        ...EmailData.payloads.valid[1],
        attachments: files
      });
      await emailPage.removeAttachedFiles(removeFiles);
      await expect(emailPage.attachedFiles, 'Attachment count should decrease after removing a file').toHaveCount(files.length - removeFiles.length);
    });

    test('Verfiy user can remove specific files', async () => {
      const files = EmailData.attachments.multiple.validFiles;
      const removeFiles = [0, 2];
      await emailPage.composeEmail({
        ...EmailData.payloads.valid[1],
        attachments: files
      });
      await emailPage.removeAttachedFiles(removeFiles);
      await expect(emailPage.attachedFiles, 'Attachment count should reflect removal of selected files').toHaveCount(files.length - removeFiles.length);
    });

    test('Verify email is sent with single file attachment', async () => {
      await emailPage.sendEmail({
        ...EmailData.payloads.valid[1],
        attachments: [EmailData.attachments.single.secondValidFile]
      });
      await expect(emailPage.successToast, 'Success toast should appear after sending email with single attachment').toBeVisible({ timeout: 5000 });
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, { timeout: 5000 });
    });
    test('Verify email is sent with multiple attachments', async() => {
      await emailPage.sendEmail({
        ...EmailData.payloads.valid[1],
        attachments: EmailData.attachments.multiple.validFiles
      });
      await expect(emailPage.successToast, 'Success toast should appear after sending email with multiple attachments').toBeVisible({timeout: 5000});
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, {timeout: 5000});
    });
    test('Verify email is sent with attachment to multiple recipients', async() => {
      await emailPage.sendEmail({
        ...EmailData.payloads.valid[2],
        attachments: [EmailData.attachments.single.validFile]
      });
      await expect(emailPage.successToast, 'Success toast should appear after sending email with attachment to multiple recipients').toBeVisible({timeout: 5000});
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, {timeout: 5000});
    })
    test('Verify email can be sent with attachment including cc and bcc recipients', async() => {
      await emailPage.sendEmail({
        ...EmailData.payloads.valid[0],
        attachments: [EmailData.attachments.single.validFile]
      });
      await expect(emailPage.successToast, 'Success toast should appear after sending email with attachments including CC and BCC').toBeVisible({timeout: 5000});
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, {timeout: 5000});
    });

    test('Verify duplicate files can be sent as attachment.', async () => {
      const duplicateFiles = EmailData.attachments.multiple.duplicateFiles;
      await emailPage.sendEmail({
        ...EmailData.payloads.valid[1],
        attachments: duplicateFiles
      });
      await expect(emailPage.successToast, 'Success toast should appear after sending duplicate file attachments').toBeVisible({ timeout: 5000 });
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, { timeout: 5000 });
    });

    test('Verify file exceeding 20Mb cannot be sent', async () => {
      await emailPage.sendEmail({
        ...EmailData.payloads.valid[1],
        attachments: [
          EmailData.attachments.single.largeFile
        ]
      });
      await expect(emailPage.invalidSizeFailureToast, 'Failure toast should appear when attachment size exceeds 20MB').toBeVisible({ timeout: 15000 });
      await expect(emailPage.invalidSizeFailureToast, 'Failure toast should disappear after displaying attachment size error').toHaveCount(0, { timeout: 15000 });
    });

    test('Verify file name with special characters can be sent', async () => {
      await emailPage.sendEmail({
        ...EmailData.payloads.valid[1],
        attachments: [
          EmailData.attachments.single.specialCharFile
        ]
      });
      await expect(emailPage.successToast, 'Success toast should appear when attachment filename contains special characters').toBeVisible({ timeout: 5000 });
      await expect(emailPage.successToast, 'Success toast should disappear after confirmation').toHaveCount(0, { timeout: 5000 });
    });

    test('Verify user cannot attach more than 10 files', async () => {
      await emailPage.sendEmail({
        ...EmailData.payloads.valid[1],
        attachments: EmailData.attachments.multiple.moreThanMaxFiles
      });
      await expect(emailPage.maxFileFailureToast, 'Failure toast should appear when attaching more than 10 files').toBeVisible({ timeout: 5000 });
      await expect(emailPage.maxFileFailureToast, 'Failure toast should disappear after displaying max file limit error').toHaveCount(0, { timeout: 5000 });
    });

    test('Verify user cannot send an empty file in attachment', async () => {
      await emailPage.sendEmail({
        ...EmailData.payloads.valid[1],
        attachments: [
          EmailData.attachments.single.emptyFile
        ]
      });
      await expect(emailPage.invalidSizeFailureToast, 'Failure toast should appear when attaching an empty file').toBeVisible({ timeout: 5000 });
      await expect(emailPage.invalidSizeFailureToast, 'Failure toast should disappear after displaying empty file error').toHaveCount(0, { timeout: 5000 });
    });
    
  });
});
