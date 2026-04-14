import { test,expect } from '../../fixtures/api/base-test';
import { EmailApiService } from '../../services/email-api-services';
import { emailPayload } from '../../test-data/api/email-api-data';
import { emailAcceptedResponseSchema, emailAttachmentResponseSchema } from '../../schemas/email-schema'
import { deliveryStatusResponseSchema, errorResponseSchema } from '../../schemas/common-schema';
import { validateSchema } from '../../utils/schema-validator';
import path from 'path';

test.describe('Email API test cases', () => {
let emailApi!: EmailApiService;

test.beforeEach(async({request,accessToken}) => {
    emailApi = new EmailApiService(request, accessToken);
})
test('TC_EMAIL_001 Verify valid email notification request', async () => {
  const response = await emailApi.sendEmail(emailPayload.validSingleDestination);
  expect(response.status(), "TC_EMAIL_001: Expected status 202 for valid email request").toBe(202);
  const body = await response.json();
  validateSchema(emailAcceptedResponseSchema, body);
  const deliveryRes = await emailApi.waitForDelivery(body.messageId);
  validateSchema(deliveryStatusResponseSchema, deliveryRes);
});
test('TC_EMAIL_002 Send email to multiple recipients', async() => {
    const response = await emailApi.sendEmail(emailPayload.validMultipleDestination);
    expect(response.status(), "TC_EMAIL_002: Expected status 202 for multiple recipients").toBe(202);
    const body = await response.json();
    validateSchema(emailAcceptedResponseSchema, body);
    const deliveryRes = await emailApi.waitForDelivery(body.messageId);
    validateSchema(deliveryStatusResponseSchema, deliveryRes);
});
test('TC_EMAIL_003 Send email including cc and bcc recipients', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithCcBcc);
    expect(response.status(), "TC_EMAIL_003: Expected status 202 for cc and bcc email").toBe(202);
    const body = await response.json();
    validateSchema(emailAcceptedResponseSchema, body);
    const deliveryRes = await emailApi.waitForDelivery(body.messageId);
    validateSchema(deliveryStatusResponseSchema, deliveryRes);
});
test.skip('TC_EMAIL_004 Send email with single attachment', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithAttachment);
    expect(response.status(), "TC_EMAIL_004: Expected status 202 for single attachment").toBe(202);
    const body = await response.json();
    validateSchema(emailAttachmentResponseSchema, body);
    const presigned = body.preSignedUrls[0].s3;
    const filePath = path.resolve("test-files/SamplePDF.pdf");
    const uploadResponse = await emailApi.sendEmailAttachment(presigned, filePath);
    expect(uploadResponse.status, "TC_EMAIL_004: Expected status 204 for single attachment upload").toBe(204);
    const deliveryRes = await emailApi.waitForDelivery(body.messageId);
    validateSchema(deliveryStatusResponseSchema, deliveryRes);
});
test.skip('TC_EMAIL_005 Send email with multiple attachments', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithMultipleAttachments);
    expect(response.status(), "TC_EMAIL_005: Expected status 202 for multiple attachments").toBe(202);
    const body = await response.json();
    validateSchema(emailAttachmentResponseSchema, body);
    const files = [
        "test-files/SamplePDF.pdf",
        "test-files/two-truths.png",
        "test-files/TestDoc.docx",
    ]
    const uploadResponses = await emailApi.uploadMultipleAttachments(body.preSignedUrls, files);
    for (const [index, response] of uploadResponses.entries()) {
        await test.step(`Validate upload status for ${files[index]}`, async () => {
        expect(
            response.status,
            `TC_EMAIL_005: Expected upload status 204 for ${files[index]}`
        ).toBe(204);
        });
    }
    const deliveryRes = await emailApi.waitForDelivery(body.messageId);
    validateSchema(deliveryStatusResponseSchema, deliveryRes);

});
test.skip('TC_EMAIL_006 Send email with duplicate attachments', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithDuplicateAttachments);
    expect(response.status(), "TC_EMAIL_006: Expected status 202 for duplicate attachments").toBe(202);
    const body = await response.json();
    validateSchema(emailAttachmentResponseSchema, body);
    const files = [
        "test-files/SamplePDF.pdf",
        "test-files/SamplePDF.pdf"
    ];
    const uploadResponses = await emailApi.uploadMultipleAttachments(body.preSignedUrls, files);
    for (const [index, response] of uploadResponses.entries()) {
        await test.step(
        `Validate duplicate upload ${index + 1} (${files[index]})`,
        async () => {
            expect(
            response.status,
            `TC_EMAIL_006: Expected upload status 204 for duplicate file ${files[index]}`
            ).toBe(204);
        });
    }
    const deliveryRes = await emailApi.waitForDelivery(body.messageId);
    validateSchema(deliveryStatusResponseSchema, deliveryRes);
});
test.skip("TC_EMAIL_007 Send email with empty file as attachment", async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithEmptyFileAttachment);
    expect(response.status(), "TC_EMAIL_007: Expected status 202 for empty file attachment").toBe(202);
    const body = await response.json();
    validateSchema(emailAttachmentResponseSchema, body);
    const filePath = path.resolve('test-files/empty.txt');
    const presigned = body.preSignedUrls[0].s3;
    const uploadResponse = await emailApi.sendEmailAttachment(presigned, filePath);
    expect(uploadResponse.status, "TC_EMAIL_007: Expected upload status 204").toBe(204);
    const deliveryRes = await emailApi.waitForDelivery(body.messageId);
    validateSchema(deliveryStatusResponseSchema, deliveryRes);
});
test('TC_EMAIL_008 Send email with more than 10 attachments', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithMoreThan10Attachments);
    expect(response.status(), "TC_EMAIL_008: Expected status 400 for >10 attachments").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_008: Expected attachment limit error message").toBe("Attachments can't exceed 10.")
});
test('TC_EMAIL_009 Send email with invalid file name', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithInvalidAttachment);
    expect(response.status(), "TC_EMAIL_009: Expected status 400 for invalid file name").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_009: Expected invalid filename error").toBe("FileName is not valid")
});
test.skip('TC_EMAIL_010 Send email with file size exceeding the allowed limit', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithLargeAttachment);
    expect(response.status(), "TC_EMAIL_010: Expected status 202 for large attachment request").toBe(202);
    const body = await response.json();
    validateSchema(emailAttachmentResponseSchema, body);
    const filePath = path.resolve('test-files/Video2.mp4');
    const presigned = body.preSignedUrls[0].s3;
    const uploadResponse = await emailApi.sendEmailAttachment(presigned, filePath);
    expect(uploadResponse.status, "TC_EMAIL_010: Expected upload status 204").toBe(204);
})
test('TC_EMAIL_011 Send email with empty file name', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithEmptyAttachment);
    expect(response.status(), "TC_EMAIL_011: Expected status 400 for empty filename").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_011: Expected empty filename error").toBe("FileName cannot be empty");
});
test('TC_EMAIL_012 Send email with invalid fileName field in attachments array object', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithInvalidFileName);
    expect(response.status(), "TC_EMAIL_012: Expected status 400 for invalid filename field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_012: Expected invalid filename error").toBe("FileName is not valid");
});
test('TC_EMAIL_013 Send email with invalid url in attachments array object', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithInvalidURL);
    expect(response.status(), "TC_EMAIL_013: Expected status 400 for invalid URL").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_013: Expected invalid URL error").toBe("Url is not valid");
});
test('TC_EMAIL_014 Send email with empty fileName field in attachments array object', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithEmptyFileName);
    expect(response.status(), "TC_EMAIL_014: Expected status 400 for empty filename").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_014: Expected empty filename error").toBe("FileName cannot be empty");
});
test('TC_EMAIL_015 Send email with mixed type of data type in attachments array', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithMultipleAttachmentType);
    expect(response.status(), "TC_EMAIL_015: Expected status 400 for mixed data type").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_015: Expected mixed data type error").toBe("Attachments must be array of filenames");

});
test('TC_EMAIL_016 Send email with additional fields in attachments array object', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithAdditionalFieldInAttachments);
    expect(response.status(), "TC_EMAIL_016: Expected status 400 for additional fields").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_016: Expected additional fields error").toBe("Attachments must contain only fileName and url");
});
test('TC_EMAIL_017 Send email with service value not in lowercase',async() => {
    const response = await emailApi.sendEmail(emailPayload.uppercaseServiceValue);
    expect(response.status(), "TC_EMAIL_017: Expected status 400 for uppercase service value").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_017: Expected uppercase service value error").toBe("Service must be one of: email, slack, sms, whatsapp");
});
test('TC_EMAIL_018 Send email with unsupported service value',async() => {
    const response = await emailApi.sendEmail(emailPayload.invalidServiceValue);
    expect(response.status(), "TC_EMAIL_018: Expected status 400 for unsupported service value").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_018: Expected unsupported service value error").toBe("Service must be one of: email, slack, sms, whatsapp");
});
test('TC_EMAIL_019 Send email with missing service field', async() => {
    const response = await emailApi.sendEmail(emailPayload.serviceFieldMissing);
    expect(response.status(), "TC_EMAIL_019: Expected status 400 for missing service field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_019: Expected missing service field error").toBe("service is required");
});
test('TC_EMAIL_020 Send email with subject field missing', async() => {
    const response = await emailApi.sendEmail(emailPayload.subjectFieldMissing);
    expect(response.status(), "TC_EMAIL_020: Expected status 400 for missing subject field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_020: Expected missing subject field error").toBe("subject is required");
})
test('TC_EMAIL_021 Send email with empty subject field', async() => {
    const response = await emailApi.sendEmail(emailPayload.subjectFieldEmpty);
    expect(response.status(), "TC_EMAIL_021: Expected status 400 for empty subject field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_021: Expected empty subject field error").toBe("Subject can't be empty for email.");
})
test('TC_EMAIL_022 Send email with subject longer than 255 characters', async() => {
    const response = await emailApi.sendEmail(emailPayload.longerSubjectField);
    expect(response.status(), "TC_EMAIL_022: Expected status 400 for subject longer than 255 characters").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_022: Expected subject longer than 255 characters error").toBe("Subject must not exceed 255 characters.");
})
test('TC_EMAIL_023 Send email with body field missing', async() => {
    const response = await emailApi.sendEmail(emailPayload.bodyFieldMissing);
    expect(response.status(), "TC_EMAIL_023: Expected status 400 for missing body field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_023: Expected missing body field error").toBe("body is required");
})
test('TC_EMAIL_024 Send email with empty body field', async() => {
    const response = await emailApi.sendEmail(emailPayload.bodyFieldEmpty);
    expect(response.status(), "TC_EMAIL_024: Expected status 400 for empty body field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_024: Expected empty body field error").toBe("Body can't be empty for email.");
});
test('TC_EMAIL_025 Send email with invalid destination format', async() => {
    const response = await emailApi.sendEmail(emailPayload.invalidDestinationFormat);
    expect(response.status(), "TC_EMAIL_025: Expected status 400 for invalid destination format").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_025: Expected invalid destination format error").toBe(`Email ${emailPayload.invalidDestinationFormat.destination} in destination is invalid.`);

})
test('TC_EMAIL_026 Send email with trailing commas in destination field', async() => {
    const response = await emailApi.sendEmail(emailPayload.trailingCommasInDestination);
    expect(response.status(), "TC_EMAIL_026: Expected status 400 for trailing commas in destination field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_026: Expected trailing commas in destination field error").toBe("An invalid destination is not allowed. An empty or invalid destination value was detected");
})
test('TC_EMAIL_027 Send email with duplicate destination format', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithDuplicateDestination);
    expect(response.status(), "TC_EMAIL_027: Expected status 202 for duplicate destination format").toBe(202);
    const body = await response.json();
    validateSchema(emailAcceptedResponseSchema, body);
    const deliveryRes = await emailApi.waitForDelivery(body.messageId);
    validateSchema(deliveryStatusResponseSchema, deliveryRes);
})
test('TC_EMAIL_028 Send email with destination field missing', async() => {
    const response = await emailApi.sendEmail(emailPayload.destinationFieldMissing);
    expect(response.status(), "TC_EMAIL_028: Expected status 400 for missing destination field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_028: Expected missing destination field error").toBe("destination is required");
})
test('TC_EMAIL_029 Send email with empty destination field', async() => {
    const response = await emailApi.sendEmail(emailPayload.destinationFieldEmpty);
    expect(response.status(), "TC_EMAIL_029: Expected status 400 for empty destination field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_029: Expected empty destination field error").toBe("Destination can't be empty for email.");
})
test('TC_EMAIL_030 Send email with additional message field', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithMessageField);
    expect(response.status(), "TC_EMAIL_030: Expected status 400 for additional message field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_030: Expected additional message field error").toBe("Message is not allowed for email service");
})
test('TC_EMAIL_031 Send email with unsupported additional request field', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithAdditionalField);
    expect(response.status(), "TC_EMAIL_031: Expected status 400 for unsupported additional request field").toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message, "TC_EMAIL_031: Expected unsupported additional request field error").toBe("priority is not allowed");
})

});

