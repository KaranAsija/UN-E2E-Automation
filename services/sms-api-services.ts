import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { DeliveryStatusResponse } from '../types/sms-api-types';
export class SmsApiService {

  private request: APIRequestContext;
  private headers: Record<string, string>;

  constructor(request: APIRequestContext, accessToken: string) {

    this.request = request;

    this.headers = {
      Authorization: `Bearer ${accessToken}`
    };

  }

  async sendSMS(payload: unknown): Promise<APIResponse> {

    return await this.request.post('/notify', {
      headers: this.headers,
      data: payload
    });

  }

  async getDelvieryStatus(messageId: string): Promise<APIResponse> {

    return await this.request.get(`/delivery-status/${messageId}`, {
      headers: this.headers
    });

  }

  async waitForDelivery(
    messageId: string,
    expectedStatus = 'TWILIO:queued'
  ): Promise<DeliveryStatusResponse> {

    let body!: DeliveryStatusResponse;

    await expect.poll(async () => {

      const res = await this.getDelvieryStatus(messageId);

      body = await res.json();

      return body.data.deliveryStatus;

    }, {
      timeout: 20000,
      intervals: [2000]
    }).toBe(expectedStatus);

    return body;

  }

}
