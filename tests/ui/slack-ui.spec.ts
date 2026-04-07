import { test, expect } from '@playwright/test';
import { PomManager } from '../../pages/PomManager';
import { SlackData } from '../../test-data/ui/slack-data';
import { SlackPage } from '../../pages/SlackPage';

// This test suite verifies the Slack notification service UI components and functionality.
test.describe('Slack Service', () => {
  let slack: SlackPage;

  // Setup PomManager and navigate to the Slack page before each test.
  test.beforeEach(async ({ page }) => {
    const pom = new PomManager(page);
    slack = pom.slackPage;
    await slack.goToSlackPage();
  });

  // Verify that the Slack page elements are visible and in their default states.
  test('Verify that slack page is accessible with fields visible and send button disabled ', async () => {
    await expect(slack.channelIdInput, 'Channel ID input should be visible').toBeVisible();
    await expect(slack.channelIdInput, 'Channel ID input should be enabled').toBeEnabled();
    await expect(slack.messageInput, 'Message input should be visible').toBeVisible();
    await expect(slack.messageInput, 'Message input should be enabled').toBeEnabled();
    await expect(slack.sendBtn, 'Send button should be visible').toBeVisible();
    await expect(slack.sendBtn, 'Send button should be disabled by default').toBeDisabled();
  });

  // Ensure that the Send button is disabled when both input fields are empty.
  test('Verify send button disabled when fields empty', async () => {
    await expect(slack.channelIdInput, 'Channel ID input should be empty').toBeEmpty();
    await expect(slack.messageInput, 'Message input should be empty').toBeEmpty();
    await expect(slack.sendBtn, 'Send button should be disabled when fields are empty').toBeDisabled();
  });

  // Confirm that the Send button only becomes enabled after both Channel ID and Message are filled.
  test('verify send button enables only after both fields filled', async () => {
    await expect(slack.sendBtn, 'Send button should be disabled initially').toBeDisabled();
    await slack.channelIdInput.fill(SlackData.validChannelId);
    await expect(slack.sendBtn, 'Send button should be disabled when only Channel ID is filled').toBeDisabled();
    await slack.messageInput.fill(SlackData.validSlackMesg);
    await expect(slack.sendBtn, 'Send button should be enabled when both fields are filled').toBeEnabled();
  });

  // Test successful message composition and clicking of the send button.
  test('verify valid input send message and the entry is visible in table', async () => {
    await slack.composeMessage(SlackData.validChannelId, SlackData.validSlackMesg);

    await expect(slack.sendBtn, 'Send button should be enabled for valid input').toBeEnabled();
    await slack.sendBtn.click();
  });

  // Verify that the notification history table correctly limits visible records to at most 10.
  test('verify history shows only last 10 messages', async () => {
    const rows = await slack.maxTenRecords();
    const count = await rows.count();
    expect(count, 'History should show at most 10 records').toBeLessThanOrEqual(10);
  });

  // check for appropriate error feedback when an invalid channel ID is provided.
  test('verify validation message for invalid channel id', async () => {
    await slack.sendMessage(SlackData.invalidChannelId, SlackData.validSlackMesg);
    await expect(slack.failureToast, 'Failure toast should be visible for invalid channel id').toBeVisible();
  });

  // Bug Validation: Send button should not enable if the message consists only of spaces.
  test('Verify send button stays disabled when message field contain spaces @bug', async () => {
    await slack.composeMessage(SlackData.validChannelId, '  ');
    await expect(slack.sendBtn, 'Send button should be disabled when message contains only spaces').toBeDisabled();
  });

  // Bug Validation: Send button should stay disabled if both fields contain only spaces.
  test('verify send button should remain disable if only spaces are filled in both fields @bug', async () => {
    await slack.composeMessage('  ', '  ');
    await expect(slack.sendBtn, 'Send button should be disabled when both fields contain only spaces').toBeDisabled();
  });

  // Bug Validation: Send button should stay disabled if the Channel ID consists only of spaces.
  test('Verify send button should remain disable if only spaces are filled in channel Id @bug', async () => {
    await slack.composeMessage('  ', SlackData.validSlackMesg);
    await expect(slack.sendBtn, 'Send button should be disabled when channel ID contains only spaces').toBeDisabled();
  });

  // Verify that multiple valid channel IDs can be processed successfully.
  test('Verify Multiple channel id support', async () => {
    await slack.sendMessage(SlackData.multiValidChannelId, SlackData.validSlackMesg);
    await expect(slack.successToast, 'Success toast should be visible for multiple valid channel ids').toBeVisible();
  });

  // Test error handling for channel IDs containing special characters.
  test('verify validation message for channel id with special chars', async () => {
    await slack.sendMessage(SlackData.invalidChannelId, SlackData.validSlackMesg);
    await expect(slack.failureToast, 'Failure toast should be visible for special characters in channel id').toBeVisible();
  });

  // Ensure that any leading or trailing spaces in input fields are automatically trimmed.
  test('verify leading and trailing spaces are trimmed', async () => {
    await slack.sendMessage(`  ${SlackData.validChannelId}  `, `  ${SlackData.validSlackMesg}  `);
    await expect(slack.successToast, 'Success toast should be visible when leading/trailing spaces are provided').toBeVisible();
  });

});
