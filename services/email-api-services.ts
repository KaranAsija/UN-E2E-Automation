import fs from 'fs';
import FormData from "form-data";
import axios, { AxiosResponse } from 'axios';
import path from 'path';
import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { PresignedUrl,  PreSignedUrlWrapper, DeliveryStatusResponse} from '../types/email-api-types';
export class EmailApiService  {
    private request: APIRequestContext;
    private headers: Record<string, string>;
    constructor(request: APIRequestContext,accessToken: string){
        this.request = request;
        this.headers = {
            Authorization: `Bearer ${accessToken}`
        };
    }
    
    async sendEmail(payload: unknown): Promise<APIResponse> {
        return await this.request.post('/notify', {
            headers: this.headers,
            data: payload
        })
    }
    async getDelvieryStatus(messageId: string): Promise<APIResponse>{
        return await this.request.get(`/delivery-status/${messageId}`, {
            headers: this.headers
        });
    }
    async getLogs(): Promise<APIResponse> {
        return await this.request.get('/logs', {
            headers: this.headers
        });
    }
    async sendEmailAttachment(
        presigned: PresignedUrl,
        filePath: string
    ): Promise<AxiosResponse> {
        const form = new FormData();
        for (const key in presigned.fields) {
            form.append(key, presigned.fields[key]);
        }
        form.append("file", fs.createReadStream(filePath));
        const uploadResponse = await axios.post(presigned.url, form, {
            headers: {
                ...form.getHeaders()
            }
        });
        return uploadResponse;
    }
    async uploadMultipleAttachments(
        preSignedUrls: PreSignedUrlWrapper[],
        files: string[]
    ): Promise<AxiosResponse[]> {

        const uploadPromises = preSignedUrls.map((urlObj, index) => {

        const presigned = urlObj.s3;
        const filePath = path.resolve(files[index]);

        return this.sendEmailAttachment(presigned, filePath);
        });

        return Promise.all(uploadPromises);
    }

 async waitForDelivery(
    messageId: string,
    expectedStatus = 'sent'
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
