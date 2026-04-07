import { SlackTestData } from '../../types/slack-types';
import { requireEnv } from '../../config/properties';

export const SlackData: SlackTestData = {
  validChannelId: requireEnv('VALID_CHANNEL_ID1'),
  multiValidChannelId: `${requireEnv('VALID_CHANNEL_ID1')}, ${requireEnv('VALID_CHANNEL_ID2')}`,
  invalidChannelId: 'AAAAA8769QE',
  validSlackMesg: 'Test'
};
