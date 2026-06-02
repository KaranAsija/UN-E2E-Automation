import { EmailPayload } from "../../types/email-api-types";
import { getEmailConfig } from "../../config/properties";
const emailConfig = getEmailConfig();
export const emailPayload: Record<string, EmailPayload> = {
    validSingleDestination: {
        service: "email",
        subject: "Test subject", 
        body: "Test Body",
        destination: emailConfig.primaryEmail
    },
    validMultipleDestination: {
        service: "email",
        subject: "Test subject", 
        body: "Test Body",
        destination: `${emailConfig.primaryEmail}, ${emailConfig.secondaryEmail}`
    },
    emailWithCcBcc: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: emailConfig.primaryEmail,
        cc: emailConfig.primaryEmail,
        bcc: emailConfig.primaryEmail
    },
    emailWithAttachment: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: emailConfig.primaryEmail,
        attachments: [
            "SamplePDF.pdf"
        ]
    },
    emailWithMultipleAttachments: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: emailConfig.primaryEmail,
        attachments: [
            "SamplePDF.pdf", "two-truths.png", "TestDoc.docx"
        ]
    },
    emailWithDuplicateAttachments: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: emailConfig.primaryEmail,
        attachments: [
            "SamplePDF.pdf", "SamplePDF.pdf"
        ]
    },
    emailWithDuplicateDestination: {
        service: "email",
        destination: `${emailConfig.primaryEmail}, ${emailConfig.primaryEmail}`,
        subject: "Test Subject",
        body: "Test Body"
    },
    emailWithEmptyFileAttachment: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: emailConfig.primaryEmail,
        attachments: [
            "empty.txt"
        ]
    },
    emailWithInvalidAttachment: {
        service: "email",
        subject: "Test Subject",
        body: "Test body",
        destination: emailConfig.primaryEmail,
        attachments: [
            ".testPDF.pdf"
        ]
    },
    emailWithEmptyAttachment: {
        service: "email",
        subject: "Test Subject",
        body: "Test body",
        destination: emailConfig.primaryEmail,
        attachments: [
            ""
        ]
    },
    emailWithAttachmentObject: {
        service: "email",
        subject: "Test Subject",
        body: "Test body",
        destination: emailConfig.primaryEmail,
        attachments: [
            {
                "fileName": "testPDF.pdf",
                "url": "https://example.com/test.pdf"
            }
        ]
    },
    emailWithInvalidFileName: {
        service: "email",
        subject: "Test Subject",
        body: "Test body",
        destination: emailConfig.primaryEmail,
        attachments: [
            {
                "fileName": ".testPDF.pdf",
                "url": "https://example.com/test.pdf"
            }
        ]
    },
    emailWithEmptyFileName: {
        service: "email",
        subject: "Test Subject",
        body: "Test body",
        destination: emailConfig.primaryEmail,
        attachments: [
            {
                "fileName": "",
                "url": "https://example.com/test.pdf"
            }
        ]
    },
    emailWithMultipleAttachmentType: {
        service: "email",
        subject: "Test Subject",
        body: "Test Body",
        destination: emailConfig.primaryEmail,
        attachments: [
            "test.pdf",
        {
            "fileName": "testPDF.pdf", 
            "url": "https://example.com/test.pdf"
        }
        ]
    },
    emailWithInvalidURL: {
        service: "email",
        subject: "Test Subject",
        body: "Test body",
        destination: emailConfig.primaryEmail,
        attachments: [
            {
                "fileName": "testPDF.pdf",
                "url": "not-a-url"
            }
        ]
    },
    emailWithAdditionalFieldInAttachments: {
        service: "email",
        subject: "Test Subject",
        body: "Test Body",
        destination: emailConfig.primaryEmail,
        attachments: [
        {
            "fileName": "testPDF.pdf", 
            "url": "https://example.com/test.pdf",
            "size": 300
        }
        ]
    },
    emailWithMoreThan10Attachments: {
        service: "email",
        subject: "Test Subject",
        body: "Test Body",
        destination: emailConfig.primaryEmail,
        attachments: [
            "testPDF.pdf", "testJPG.jpg", "testDoc.docx", "test.pdf", "test123.pdf", "Test12345.png", "test.csv", "testCSV.csv", "test.jmx", "test.png", "test.pdf"
        ]
    },
    emailWithLargeAttachment: {
        service: "email",
        subject: "Test subject",
        body: "Test body",
        destination: emailConfig.primaryEmail,
        attachments: [
            'Video.mp4'
        ]
    },
    serviceFieldMissing: {
        destination: emailConfig.primaryEmail,
        subject: "Test subject",
        body: "Test body"
    },
    subjectFieldMissing: {
        service: "email",
        destination: emailConfig.primaryEmail,
        body: "Test body"
    },
    bodyFieldMissing: {
        service: "email",
        destination: emailConfig.primaryEmail,
        subject: "Test Subject"
    },
    destinationFieldMissing: {
        service: "email",
        subject: "Test Subject",
        body: "Test Body"
    },
    subjectFieldEmpty: {
        service: "email",
        destination: emailConfig.primaryEmail,
        body: "Test body",
        subject: ""
    },
    bodyFieldEmpty: {
        service: "email",
        destination: emailConfig.primaryEmail,
        body: "",
        subject: "Test Subject"
    },
    destinationFieldEmpty: {
        service: "email",
        destination: "",
        body: "Test body",
        subject: "Test Subject"
    },
    longerSubjectField: {
        service: "email",
        destination: emailConfig.primaryEmail,
        body: "Test body",
        subject: "A".repeat(256)
    },
    invalidDestinationFormat: {
        service: "email",
        destination: "karanasija8483@g",
        subject: "Test Subject",
        body: "Test Body"
    },
    emailWithMessageField: {
        service: "email",
        destination: emailConfig.primaryEmail,
        subject: "Test Subject",
        body: "Test Body",
        message: "Test message"
    },
    emailWithAdditionalField: {
        service: "email",
        destination: emailConfig.primaryEmail,
        subject: "Test Subject",
        body: "Test Body",
        priority: "Test message"
    },
    invalidServiceValue: {
        service: "push",
        destination: emailConfig.primaryEmail,
        subject: "Test Subject",
        body: "Test Body"
    },
    trailingCommasInDestination: {
        service: "email",
        destination: `${emailConfig.primaryEmail},,`,
        subject: "Test Subject",
        body: "Test Body"
    },
    uppercaseServiceValue: {
        service: "Email",
        destination: emailConfig.primaryEmail,
        subject: "Test Subject",
        body: "Test Body"
    }
}