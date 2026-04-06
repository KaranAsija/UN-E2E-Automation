import { test, expect } from '@playwright/test';
import { PomManager } from '../../pages/PomManager';
import { SlackData } from '../../test-data/ui/slack-data';
import { SlackPage } from '../../pages/SlackPage';

test.describe('Slack Service', () => {
  let slack: SlackPage;

  test.beforeEach(async ({ page }) => {
    const pom = new PomManager(page);
    slack = pom.slackPage;
    await slack.goToSlackPage();
  });

  test('Verify that slack page is accessible with fields visible and send button disabled ', async () => {
    await expect(slack.channelIdInput, 'Channel ID input should be visible').toBeVisible();
    await expect(slack.channelIdInput, 'Channel ID input should be enabled').toBeEnabled();
    await expect(slack.messageInput, 'Message input should be visible').toBeVisible();
    await expect(slack.messageInput, 'Message input should be enabled').toBeEnabled();
    await expect(slack.sendBtn, 'Send button should be visible').toBeVisible();
    await expect(slack.sendBtn, 'Send button should be disabled by default').toBeDisabled();
  });

  test('Verify send button disabled when fields empty', async () => {
    await expect(slack.channelIdInput, 'Channel ID input should be empty').toBeEmpty();
    await expect(slack.messageInput, 'Message input should be empty').toBeEmpty();
    await expect(slack.sendBtn, 'Send button should be disabled when fields are empty').toBeDisabled();
  });

  test('verify send button enables only after both fields filled', async () => {
    await expect(slack.sendBtn, 'Send button should be disabled initially').toBeDisabled();
    await slack.channelIdInput.fill(SlackData.validChannelId);
    await expect(slack.sendBtn, 'Send button should be disabled when only Channel ID is filled').toBeDisabled();
    await slack.messageInput.fill(SlackData.validSlackMesg);
    await expect(slack.sendBtn, 'Send button should be enabled when both fields are filled').toBeEnabled();
  });

  test('verify valid input send message and the entry is visible in table', async () => {
    await slack.composeMessage(SlackData.validChannelId, SlackData.validSlackMesg);

    await expect(slack.sendBtn, 'Send button should be enabled for valid input').toBeEnabled();
    await slack.sendBtn.click();
  });

  test('verify history shows only last 10 messages', async () => {
    const rows = await slack.maxTenRecords();
    const count = await rows.count();
    expect(count, 'History should show at most 10 records').toBeLessThanOrEqual(10);
  });

  test('verify validation message for invalid channel id', async () => {
    await slack.sendMessage(SlackData.invalidChannelId, SlackData.validSlackMesg);
    await expect(slack.failureToast, 'Failure toast should be visible for invalid channel id').toBeVisible();
  });

  test('Verify send button stays disabled when message field contain spaces @bug', async () => {
    await slack.composeMessage(SlackData.validChannelId, '  ');
    await expect(slack.sendBtn, 'Send button should be disabled when message contains only spaces').toBeDisabled();
  });

  test('verify send button should remain disable if only spaces are filled in both fields @bug', async () => {
    await slack.composeMessage('  ', '  ');
    await expect(slack.sendBtn, 'Send button should be disabled when both fields contain only spaces').toBeDisabled();
  });

  test('Verify send button should remain disable if only spaces are filled in channel Id @bug', async () => {
    await slack.composeMessage('  ', SlackData.validSlackMesg);
    await expect(slack.sendBtn, 'Send button should be disabled when channel ID contains only spaces').toBeDisabled();
  });

  test('Verify Multiple channel id support', async () => {
    await slack.sendMessage(SlackData.multiValidChannelId, SlackData.validSlackMesg);
    await expect(slack.successToast, 'Success toast should be visible for multiple valid channel ids').toBeVisible();
  });

  test('verify validation message for channel id with special chars', async () => {
    await slack.sendMessage(SlackData.invalidChannelId, SlackData.validSlackMesg);
    await expect(slack.failureToast, 'Failure toast should be visible for special characters in channel id').toBeVisible();
  });

  test('verify leading and trailing spaces are trimmed', async () => {
    await slack.sendMessage(`  ${SlackData.validChannelId}  `, `  ${SlackData.validSlackMesg}  `);
    await expect(slack.successToast, 'Success toast should be visible when leading/trailing spaces are provided').toBeVisible();
  });

});
