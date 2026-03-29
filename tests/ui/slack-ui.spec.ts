import { test, expect } from '../../fixtures/ui/auth';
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

  test('Verify that slack page is accessible with fields visible and send button disabled ', async ({page}) => {
    await expect(page).toHaveURL(/.*\/services\/slack/);
    await expect(slack.channelIdInput).toBeVisible();
    await expect(slack.channelIdInput).toBeEnabled();
    await expect(slack.messageInput).toBeVisible();
    await expect(slack.messageInput).toBeEnabled();
    await expect(slack.sendBtn).toBeVisible();
    await expect(slack.sendBtn).toBeDisabled();
  });

  test('Verify send button disabled when fields empty', async ({page}) => {
    await expect(slack.channelIdInput).toBeEmpty();    
    await expect(slack.messageInput).toBeEmpty();
    await expect(slack.sendBtn).toBeDisabled();
  });

  test('verify send button enables only after both fields filled', async ({page}) => {
    await expect(slack.sendBtn).toBeDisabled();
    await slack.channelIdInput.fill(SlackData.validChannelId);
    await expect(slack.sendBtn).toBeDisabled();
    await slack.messageInput.fill(SlackData.validSlackMesg);
    await expect(slack.sendBtn).toBeEnabled();
  });

  test('verify valid input send message and the entry is visible in table', async ({page}) => {
    await slack.channelIdInput.fill(SlackData.validChannelId);
    await slack.messageInput.fill(SlackData.validSlackMesg);

    await expect(slack.sendBtn).toBeEnabled();
    await slack.sendBtn.click();
  });

  test('verify history shows only last 10 messages', async ({page}) => {
   const rows = await slack.maxTenRecords(); 
    await expect(rows).toHaveCount(10);
  });

  test('verify validation message for invalid channel id', async ({page}) => {
    await slack.channelIdInput.fill(SlackData.invalidChannelId);
    await slack.messageInput.fill(SlackData.validSlackMesg);
    await slack.sendBtn.click();
     await expect(slack.failureToast).toBeVisible();
  });

  test('Verify send button stays disabled when message field contain spaces @bug', async ({page}) => {
    await slack.channelIdInput.fill(SlackData.validChannelId);
    await slack.messageInput.fill('  ');
    await expect(slack.sendBtn).toBeDisabled();
  });

  test('verify send button should remain disable if only spaces are filled in both fields @bug', async ({page}) => {
    await slack.channelIdInput.fill('  ');
    await slack.messageInput.fill('  ');
    await expect(slack.sendBtn).toBeDisabled(); 
  });

  test('Verify send button should remain disable if only spaces are filled in channel Id @bug', async ({page}) => {
    await slack.channelIdInput.fill('  ');
    await slack.messageInput.fill(SlackData.validSlackMesg);
    await expect(slack.sendBtn).toBeDisabled();
  });

  test('Verify Multiple channel id support', async ({page}) => {
    await slack.channelIdInput.fill(SlackData.multiValidChannelId);
    await slack.messageInput.fill(SlackData.validSlackMesg);
    await expect(slack.sendBtn).toBeEnabled();
    await slack.sendBtn.click();
    await expect(slack.successToast).toBeVisible();
  });

  test('verify validation message for channel id with special chars', async () => {
    await slack.channelIdInput.fill(SlackData.invalidChannelId);
    await slack.messageInput.fill(SlackData.validSlackMesg);
    await slack.sendBtn.click();
    await expect(slack.failureToast).toBeVisible();
  });

  test('verify leading and trailing spaces are trimmed', async () => {
    await slack.channelIdInput.fill(`  ${SlackData.validChannelId}  `);
    await slack.messageInput.fill(`  ${SlackData.validSlackMesg}  `);
    await slack.sendBtn.click();
    await expect(slack.successToast).toBeVisible();

  });

});
