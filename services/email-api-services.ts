import fs from 'fs';
import FormData from "form-data";
import axios, { AxiosResponse } from 'axios';
import path from 'path';
import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { PresignedUrl,  PreSignedUrlWrapper, DeliveryStatusResponse} from '../types/email-api-types';

/**
 * Service class responsible for interacting with the Email Notification API.
 * Provides helper methods to:
 * - send emails
 * - upload attachments using presigned S3 URLs
 * - check delivery status
 * - poll until delivery status reaches expected state
 */
export class EmailApiService  {
    // Playwright API request context used to make HTTP requests.
    private request: APIRequestContext;
    /**
     * Common headers used for authenticated API requests.
     * Currently includes Bearer authorization token.
     */
    private headers: Record<string, string>;
    constructor(request: APIRequestContext,accessToken: string){
        // Initializes EmailApiService instance.
        this.request = request;
        this.headers = {
            Authorization: `Bearer ${accessToken}`
        };
    }
    // Sends an email notification request without attachment
    async sendEmail(payload: unknown): Promise<APIResponse> {
        console.log("POST /notify request payload:");
        console.log(payload);
        return await this.request.post('/notify', {
            headers: this.headers,
            data: payload
        })
    }
    //  Fetches delivery status of a previously triggered email.
    async getDeliveryStatus(messageId: string): Promise<APIResponse>{
        return await this.request.get(`/delivery-status/${messageId}`, {
            headers: this.headers
        });
    }
    /*Uploads a single attachment file to S3 using a presigned URL.
     * This method constructs multipart/form-data request using fields provided
     * by backend and uploads file directly to S3 bucket.
    */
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
    //Uploads multiple attachment files in parallel using multiple presigned URLs.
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
    // Polls email delivery status until expected status is reached or timeout occurs.
    async waitForDelivery(
        messageId: string,
        expectedStatus = 'sent'
    ): Promise<DeliveryStatusResponse> {
        let body!: DeliveryStatusResponse;

        await expect.poll(async () => {
        const res = await this.getDeliveryStatus(messageId);
        body = await res.json();
        return body.data.deliveryStatus;
    }, {
        timeout: 20000,
        intervals: [2000]
    }).toBe(expectedStatus);

  return body;
}
    async sendEmailAndWaitForDelivery(payload: unknown) {
        console.log("Sending email request payload:");
        console.log(payload);
        const response = await this.sendEmail(payload);
        console.log(`Response status: ${response.status()}`);
        const body = await response.json();
        console.log("Email API response body:");
        console.log(body);
        console.log(`messageId generated: ${body.messageId}`);
        const deliveryStatus = await this.waitForDelivery(body.messageId);
        console.log("Delivery status response:");
        console.log(deliveryStatus);

        return {
            response,
            body,
            deliveryStatus
        };
    }
    async sendEmailAndGetResponseBody(payload: unknown) {
        console.log("Sending email request payload:");
        console.log(payload);
        const response = await this.sendEmail(payload);
        console.log(`Response status: ${response.status()}`);
        const body = await response.json();
        console.log("Error response body:");
        console.log(body);
        return {
            response,
            body
        };
    }
    async sendEmailUploadAttachmentsAndWaitDelivery(
        payload: unknown,
        files: string[]
    ) {
    console.log("Sending email with attachments payload:");
    console.log(payload);
    const response = await this.sendEmail(payload);
    console.log(`Response status: ${response.status()}`);
    const body = await response.json();
    console.log("Attachment API response:");
    console.log(body);

    console.log("Uploading attachments:");
    await this.uploadMultipleAttachments(
        body.preSignedUrls,
        files
    );
    console.log("Attachments uploaded successfully");
    console.log(`messageId generated: ${body.messageId}`);
    const deliveryStatus = await this.waitForDelivery(body.messageId);
    console.log("Delivery status response:");
    console.log(deliveryStatus);
    return {
        response,
        body,
        deliveryStatus
    };
    }
}
