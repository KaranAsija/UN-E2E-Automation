import { test,expect } from '../../fixtures/api/base-test';
import { EmailApiService } from '../../services/email-api-services';
import { emailPayload } from '../../test-data/api/email-api-data';
import { emailAcceptedResponseSchema, emailAttachmentResponseSchema } from '../../schemas/email-schema'
import { deliveryStatusResponseSchema, errorResponseSchema } from '../../schemas/common-schema';
import { validateSchema } from '../../utils/schema-validator';
import path from 'path';
import { DeliveryStatusResponse } from '../../types/email-api-types';
import { APIResponse } from '@playwright/test';

test.describe('Email API test cases', async() => {
let emailApi!: EmailApiService;

test.beforeEach(async({request,accessToken}) => {
    emailApi = new EmailApiService(request, accessToken);
});
test.only('TC_EMAIL_001 Verify valid email notification request', async () => {
  let result: {
    response: APIResponse;
    body: any;
    deliveryStatus: DeliveryStatusResponse;
    messageId?: string;
};
  await test.step('Send email request and wait for delivery', async () => {
    result = await emailApi.sendEmailAndWaitForDelivery(emailPayload.validSingleDestination);
  });
  await test.step('Validate response schema', async () => {
    expect(result.response.status(), "TC_EMAIL_001: Expected status 202 for valid email request").toBe(202);
    validateSchema(emailAcceptedResponseSchema, result.body);
  });
  await test.step('Validate delivery status schema', async () => {
    validateSchema(deliveryStatusResponseSchema, result.deliveryStatus);
  });
});
test('TC_EMAIL_002 Send email to multiple recipients', async() => {
    let result: {
    response: APIResponse,
    body: APIResponse,
    deliveryStatus: DeliveryStatusResponse
};
    await test.step('Send email request and wait for delivery', async () => {
    result = await emailApi.sendEmailAndWaitForDelivery(emailPayload.validMultipleDestination);
  });
    await test.step('Validate response schema', async () => {
        expect(result.response.status(), "TC_EMAIL_002: Expected status 202 for multiple recipients").toBe(202);
        validateSchema(emailAcceptedResponseSchema, result.body);
    });
    await test.step('Validate delivery status schema', async () => {
        validateSchema(deliveryStatusResponseSchema, result.deliveryStatus);
    });
});
test('TC_EMAIL_003 Send email including cc and bcc recipients', async() => {
    let result: {
    response: APIResponse,
    body: APIResponse,
    deliveryStatus: DeliveryStatusResponse
};

    await test.step('Send email request and wait for delivery', async () => {
        result = await emailApi.sendEmailAndWaitForDelivery(emailPayload.emailWithCcBcc);
    });

    await test.step('Validate accepted response schema', async () => {
        expect(result.response.status(), "TC_EMAIL_003: Expected status 202 for email with CC/BCC").toBe(202);
        validateSchema(emailAcceptedResponseSchema,result.body);
    });

    await test.step('Validate delivery status schema', async () => {
        validateSchema(deliveryStatusResponseSchema, result.deliveryStatus);
    });
});
// Attachments related test cases are skipped as the attachment functionality is not working as of now.
test.skip('TC_EMAIL_004 Send email with single attachment', async() => {
    let result: {
    response: APIResponse,
    body: APIResponse,
    deliveryStatus: DeliveryStatusResponse
    }
    await test.step('Send email with attachment and validate response', async () => {
        result = await emailApi.sendEmailUploadAttachmentsAndWaitDelivery(emailPayload.emailWithAttachment, ["test-files/SamplePDF.pdf"]);
    });
    await test.step('Validate accepted response schema', async () => {
        expect(result.response.status(), "TC_EMAIL_004: Expected status 202 for email with attachment").toBe(202);
        validateSchema(emailAttachmentResponseSchema, result.body);
    });
    await test.step('Validate delivery status schema', async () => {
        validateSchema(deliveryStatusResponseSchema, result.deliveryStatus);
    });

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
    expect(response.status()).toBe(202);
    const body = await response.json();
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
    expect(response.status()).toBe(202);
    const body = await response.json();
    validateSchema(emailAttachmentResponseSchema, body);
    const filePath = path.resolve('test-files/empty.txt');
    const presigned = body.preSignedUrls[0].s3;
    const uploadResponse = await emailApi.sendEmailAttachment(presigned, filePath);
    expect(uploadResponse.status).toBe(204);
    const deliveryRes = await emailApi.waitForDelivery(body.messageId);
    validateSchema(deliveryStatusResponseSchema, deliveryRes);
});
test.only('TC_EMAIL_008 Send email with more than 10 attachments', async() => {
    let result: {
        response: APIResponse,
        body: any
    };
    await test.step('Send email request with more than 10 attachments', async () => {
        result = await emailApi.sendEmailAndGetResponseBody(emailPayload.emailWithMoreThan10Attachments);
    });
    await test.step('Validate error response schema and message', async () => {
        expect(result.response.status(), "TC_EMAIL_008: Expected status 400 for more than 10 attachments").toBe(400);
        validateSchema(errorResponseSchema, result.body);
        expect(result.body.message, "TC_EMAIL_008: Expected error message for more than 10 attachments").toBe("Attachments can't exceed 10.");
    });
});
test('TC_EMAIL_009 Send email with invalid file name', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithInvalidAttachment);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("FileName is not valid")
});
test.skip('TC_EMAIL_010 Send email with file size exceeding the allowed limit', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithLargeAttachment);
    expect(response.status()).toBe(202);
    const body = await response.json();
    const filePath = path.resolve('test-files/Video.mp4');
    const presigned = body.preSignedUrls[0].s3;
    const uploadResponse = await emailApi.sendEmailAttachment(presigned, filePath);
    expect(uploadResponse.status).toBe(204);
})
test('TC_EMAIL_011 Send email with empty file name', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithEmptyAttachment);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("FileName cannot be empty");
});
test('TC_EMAIL_012 Send email with invalid fileName field in attachmnents array object', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithInvalidFileName);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("FileName is not valid");
});
test('TC_EMAIL_013 Send email with invalid url in attachments array object', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithInvalidURL);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Url is not valid");
});
test('TC_EMAIL_014 Send email with empty fileName field in attachments array object', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithEmptyFileName);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("FileName cannot be empty");
});
test('TC_EMAIL_015 Send email with mixed type of data type in attachments array', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithMultipleAttachmentType);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Attachments must be array of filenames");
    
});
test('TC_EMAIL_016 Send email with additional fields in attachments array object', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithAdditionalFieldInAttachments);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Attachments must contain only fileName and url");
});
test('TC_EMAIL_017 Send email with service value not in lowercase',async() => {
    const response = await emailApi.sendEmail(emailPayload.uppercaseServiceValue);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Service must be one of: email, slack, sms, whatsapp");
});
test('TC_EMAIL_018 Send email with unsupported service value',async() => {
    const response = await emailApi.sendEmail(emailPayload.invalidServiceValue);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Service must be one of: email, slack, sms, whatsapp");
});
test('TC_EMAIL_019 Send email with missing service field', async() => {
    const response = await emailApi.sendEmail(emailPayload.serviceFieldMissing);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("service is required");
});
test('TC_EMAIL_020 Send email with subject field missing', async() => {
    const response = await emailApi.sendEmail(emailPayload.subjectFieldMissing);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("subject is required");
})
test('TC_EMAIL_021 Send email with subject empty subject field', async() => {
    const response = await emailApi.sendEmail(emailPayload.subjectFieldEmpty);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Subject can't be empty for email.");
})
test('TC_EMAIL_022 Send email with subject longer than 255 characters', async() => {
    const response = await emailApi.sendEmail(emailPayload.longerSubjectField);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Subject must not exceed 255 characters.");
})
test('TC_EMAIL_023 Send email with body field missing', async() => {
    const response = await emailApi.sendEmail(emailPayload.bodyFieldMissing);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("body is required");
})
test('TC_EMAIL_024 Send email with empty body field', async() => {
    const response = await emailApi.sendEmail(emailPayload.bodyFieldEmpty);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Body can't be empty for email.");
});
test('TC_EMAIL_025 Send email with invalid destination format', async() => {
    const response = await emailApi.sendEmail(emailPayload.invalidDestinationFormat);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe(`Email ${emailPayload.invalidDestinationFormat.destination} in destination is invalid.`);
    
})
test('TC_EMAIL_026 Send email with trailing commas in destination field', async() => {
    const response = await emailApi.sendEmail(emailPayload.trailingCommasInDestination);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("An invalid destination is not allowed. An empty or invalid destination value was detected");
})
test('TC_EMAIL_027 Send email with duplicate destination format', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithDuplicateDestination);
    expect(response.status()).toBe(202);
    const body = await response.json();
    validateSchema(emailAcceptedResponseSchema, body);
    const deliveryRes = await emailApi.waitForDelivery(body.messageId);
    validateSchema(deliveryStatusResponseSchema, deliveryRes);
})
test('TC_EMAIL_028 Send email with destination field missing', async() => {
    const response = await emailApi.sendEmail(emailPayload.destinationFieldMissing);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("destination is required");
})
test('TC_EMAIL_029 Send email with empty destination field', async() => {
    const response = await emailApi.sendEmail(emailPayload.destinationFieldEmpty);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Destination can't be empty for email.");
})
test('TC_EMAIL_030 Send email with additional message field', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithMessageField);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("Message is not allowed for email service");
})
test('TC_EMAIL_031 Send email with unsupported additional request field', async() => {
    const response = await emailApi.sendEmail(emailPayload.emailWithAdditionalField);
    expect(response.status()).toBe(400);
    const body = await response.json();
    validateSchema(errorResponseSchema, body);
    expect(body.message).toBe("priority is not allowed");
})

});
