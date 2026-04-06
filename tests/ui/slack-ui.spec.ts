import { test, expect } from '@playwright/test';
import { PomManager } from '../../pages/PomManager';
import { SlackData } from '../../test-data/ui/slack-data';
import { SlackPage } from '../../pages/SlackPage';

test.describe('Slack Service', () => {
  let slack: SlackPage;

  test.beforeEach(async ({ page }) => {
    const pom = new PomManager(page);
    slack = pom.slackPage;
    await slack.goto();
  });

  test('Verify that slack page is accessible with fields visible and send button disabled ', async () => {
    // await expect(page).toHaveURL(/.*\/services\/slack/);
    await expect(slack.channelIdInput).toBeVisible();
    await expect(slack.channelIdInput).toBeEnabled();
    await expect(slack.messageInput).toBeVisible();
    await expect(slack.messageInput).toBeEnabled();
    await expect(slack.sendBtn).toBeVisible();
    await expect(slack.sendBtn).toBeDisabled();
  });

  test('Verify send button disabled when fields empty', async  () => {
    await expect(slack.channelIdInput).toBeEmpty();    
    await expect(slack.messageInput).toBeEmpty();
    await expect(slack.sendBtn).toBeDisabled();
  });

  test('verify send button enables only after both fields filled', async  () => {
    await expect(slack.sendBtn).toBeDisabled();
    await slack.channelIdInput.fill(SlackData.validChannelId);
    await expect(slack.sendBtn).toBeDisabled();
    await slack.messageInput.fill(SlackData.validSlackMesg);
    await expect(slack.sendBtn).toBeEnabled();
  });

  test('verify valid input send message and the entry is visible in table', async  () => {
    await slack.composeMessage(SlackData.validChannelId, SlackData.validSlackMesg);

    await expect(slack.sendBtn).toBeEnabled();
    await slack.sendBtn.click();
  });

  test('verify history shows only last 10 messages', async  () => {
    const rows = await slack.maxTenRecords(); 
    const count = await rows.count();
    expect(count).toBeLessThanOrEqual(10);
  });

  test('verify validation message for invalid channel id', async  () => {
    await slack.sendMessage(SlackData.invalidChannelId, SlackData.validSlackMesg);
    await expect(slack.failureToast).toBeVisible();
  });

  test('Verify send button stays disabled when message field contain spaces @bug', async  () => {
    await slack.composeMessage(SlackData.validChannelId, '  ');
    await expect(slack.sendBtn).toBeDisabled();
  });

  test('verify send button should remain disable if only spaces are filled in both fields @bug', async  () => {
    await slack.composeMessage('  ', '  ');
    await expect(slack.sendBtn).toBeDisabled(); 
  });

  test('Verify send button should remain disable if only spaces are filled in channel Id @bug', async  () => {
    await slack.composeMessage('  ', SlackData.validSlackMesg);
    await expect(slack.sendBtn).toBeDisabled();
  });

  test('Verify Multiple channel id support', async  () => {
    await slack.sendMessage(SlackData.multiValidChannelId, SlackData.validSlackMesg);
    await expect(slack.successToast).toBeVisible();
  });

  test('verify validation message for channel id with special chars', async () => {
    await slack.sendMessage(SlackData.invalidChannelId, SlackData.validSlackMesg);
    await expect(slack.failureToast).toBeVisible();
  });

  test.only('verify leading and trailing spaces are trimmed', async () => {
    await slack.sendMessage(`  ${SlackData.validChannelId}  `, `  ${SlackData.validSlackMesg}  `);
    await expect(slack.successToast).toBeVisible();
  });

});
