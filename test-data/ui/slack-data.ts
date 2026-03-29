import { SlackTestData } from '../../types/slack-types';

export const SlackData: SlackTestData = {
  validChannelId: process.env.VALID_CHANNEL_ID1 || '',
  multiValidChannelId: `${process.env.VALID_CHANNEL_ID1}, ${process.env.VALID_CHANNEL_ID2}`,
  invalidChannelId: 'AAAAA8769QE',
  validSlackMesg: 'Test'
};
