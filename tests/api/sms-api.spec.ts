import { test, expect } from '../../fixtures/api/base-test';
import { SmsApiService } from '../../services/sms-api-services';
import { smsPayload } from '../../test-data/api/sms-api-data';
import { deliveryStatusResponseSchema, errorResponseSchema } from '../../schemas/common-schema';
import { smsAcceptedResponseSchema } from '../../schemas/sms-schema';
import { validateSchema } from '../../utils/schema-validator';


test.describe('SMS service test cases', async () => {
    let smsApi!: SmsApiService;
    test.beforeEach(async({request, accessToken}) => {
        smsApi = new SmsApiService(request, accessToken);
    })
    test.only('TC_SMS_001 Verify sms request with valid payload', async() => {
        const response = await smsApi.sendSMS(smsPayload.validSMS);
        expect(response.status()).toBe(202);
        const body = await response.json();
        validateSchema(smsAcceptedResponseSchema, body);
        const deliveryRes = await smsApi.waitForDelivery(body.messageId);
        validateSchema(deliveryStatusResponseSchema, deliveryRes);
    });
    test('TC_SMS_002 Verify SMS request with multiple destinations', async() => {
        const response = await smsApi.sendSMS(smsPayload.multipleDestination);
        expect(response.status()).toBe(202);
        const body = await response.json();
        
    });
    test('TC_SMS_003 Verify sms request fails when there are duplicate phone numbers in destination', async() => {
        const response = await smsApi.sendSMS(smsPayload.duplicateDestination);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Duplicate phone numbers are not allowed");
    });
    test('TC_SMS_004 Verify sms request with international phone number', async() => {
        const response = await smsApi.sendSMS(smsPayload.internationalSMS);
        expect(response.status()).toBe(202);
        const body = await response.json();
        validateSchema(smsAcceptedResponseSchema, body);
        const deliveryRes = await smsApi.waitForDelivery(body.messageId);
        validateSchema(deliveryStatusResponseSchema, deliveryRes);
    });
    test('TC_SMS_005 Send sms with special characters', async() => {
        const response = await smsApi.sendSMS(smsPayload.specialCharacters);
        expect(response.status()).toBe(202);
        const body = await response.json();
        validateSchema(smsAcceptedResponseSchema, body);
        const deliveryRes = await smsApi.waitForDelivery(body.messageId);
        validateSchema(deliveryStatusResponseSchema, deliveryRes);
    });
    test('TC_SMS_006 Verify sms request with long message length', async() => {
        const response = await smsApi.sendSMS(smsPayload.maxLengthSMS);
        expect(response.status()).toBe(202);
        const body = await response.json();
        validateSchema(smsAcceptedResponseSchema, body);
        const deliveryRes = await smsApi.waitForDelivery(body.messageId);
        validateSchema(deliveryStatusResponseSchema, deliveryRes);
    });
    test('TC_SMS_007 Verify sms request with destination field missing', async() => {
        const response = await smsApi.sendSMS(smsPayload.missingDestination);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("\"destination\" is required");
    });
    test('TC_SMS_008 Verify sms request with empty destination field', async() => {
        const response = await smsApi.sendSMS(smsPayload.emptyDestination);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Destination is required");
    });
    test('TC_SMS_007 Verify sms request with missing message field', async() => {
        const response = await smsApi.sendSMS(smsPayload.missingMessage);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("\"message\" is required");
    });
    test('TC_SMS_008 Verify sms request with service field missing', async() => {
        const response = await smsApi.sendSMS(smsPayload.missingService);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("\"service\" is required");
    });
    test('Verify sms request with empty service field', async () => {
        const response = await smsApi.sendSMS(smsPayload.emptyService);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Service must be one of: email, slack, sms");
    })
    test('TC_SMS_009 Verify sms request with empty message field', async() => {
        const response = await smsApi.sendSMS(smsPayload.emptyMessage);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Message cannot be empty");
    });
    test('TC_SMS_010 Verify sms request with message as null', async() => {
        const response = await smsApi.sendSMS(smsPayload.nullMessage);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Message must be a string");
    });
    test('TC_SMS_011 Verify sms request with invalid message field', async() => {
        const response = await smsApi.sendSMS(smsPayload.invalidMessage);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Message must be a string");
    });
    test.only('TC_SMS_012 Verify sms request with invalid phone number format in destination field', async() => {
        const response = await smsApi.sendSMS(smsPayload.invalidPhone);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Invalid phone number");
    });
    test.only('TC_SMS_018 Verify sms request with destination as null', async() => {
        const response = await smsApi.sendSMS(smsPayload.nullDestination);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Destination must be a string");
    });
    test('TC_SMS_013 Verify sms request with invalid characters in destination', async() => {
        const response = await smsApi.sendSMS(smsPayload.invalidCharacters);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Invalid phone number ");
    });
    test('TC_SMS_014 Verify sms request with spaces in phone number in destination field', async () => {
        const response = await smsApi.sendSMS(smsPayload.spaceDestination);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Invalid phone number ");
    });
    test('TC_SMS_015 Verify sms request with spaces between phone number and country code in destination field', async() => {
        const response = await smsApi.sendSMS(smsPayload.spaceDestinationAndCC);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Invalid phone number ");
    });
    test('TC_SMS_016 Verify sms request fails when destination start with zero', async() => {
        const response = await smsApi.sendSMS(smsPayload.destinationStartWithZero);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Invalid phone number ");
    });
    test('TC_SMS_016 Verify sms request with invalid service type', async() => {
        const response = await smsApi.sendSMS(smsPayload.invalidService);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("Service must be one of: email, slack, sms");
    });
    test('TC_SMS_017 Verify sms request with additional field', async() => {
        const response = await smsApi.sendSMS(smsPayload.extraField);
        expect(response.status()).toBe(400);
        const body = await response.json();
        validateSchema(errorResponseSchema, body);
        expect(body.message).toBe("\"subject\" is not allowed");
    });
})
