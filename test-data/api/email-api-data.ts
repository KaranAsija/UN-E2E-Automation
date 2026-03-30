import { EmailPayload } from "../../types/email-api-types"

export const emailPayload: Record<string, EmailPayload> = {
    validSingleDestination: {
        service: "email",
        subject: "Test subject", 
        body: "Test Body",
        destination: "karanasija8483@gmail.com"
    },
    validMultipleDestination: {
        service: "email",
        subject: "Test subject", 
        body: "Test Body",
        destination: "karanasija8483@gmail.com, dikshantsharma2005@gmail.com"
    },
    emailWithCcBcc: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: "karanasija8483@gmail.com",
        cc: "karanasija8483@gmail.com",
        bcc: "karanasija8483@gmail.com"
    },
    emailWithAttachment: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: "karanasija8483@gmail.com",
        attachments: [
            "SamplePDF.pdf"
        ]
    },
    emailWithMultipleAttachments: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: "karanasija8483@gmail.com",
        attachments: [
            "SamplePDF.pdf", "two-truths.png", "TestDoc.docx"
        ]
    },
    emailWithDuplicateAttachments: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: "karanasija8483@gmail.com",
        attachments: [
            "SamplePDF.pdf", "SamplePDF.pdf"
        ]
    },
    emailWithDuplicateDestination: {
        service: "email",
        destination: "karanasija8483@gmail.com, karanasija8483@gmail.com",
        subject: "Test Subject",
        body: "Test Body"
    },
    emailWithEmptyFileAttachment: {
        service: "email",
        subject: "Test subject",
        body: "Test Body", 
        destination: "karanasija8483@gmail.com",
        attachments: [
            "empty.txt"
        ]
    },
    emailWithInvalidAttachment: {
        service: "email",
        subject: "Test Subject",
        body: "Test body",
        destination: "karanasija8483@gmail.com",
        attachments: [
            ".testPDF.pdf"
        ]
    },
    emailWithEmptyAttachment: {
        service: "email",
        subject: "Test Subject",
        body: "Test body",
        destination: "karanasija8483@gmail.com",
        attachments: [
            ""
        ]
    },
    emailWithAttachmentObject: {
        service: "email",
        subject: "Test Subject",
        body: "Test body",
        destination: "karanasija8483@gmail.com",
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
        destination: "karanasija8483@gmail.com",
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
        destination: "karanasija8483@gmail.com",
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
        destination: "karanasija8483@gmail.com",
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
        destination: "karanasija8483@gmail.com",
        attachments: [
            {
                "fileName": "testPDF.pdf",
                "url": "https://example.com/test.pdf"
            }
        ]
    },
    emailWithAdditionalFieldInAttachments: {
        service: "email",
        subject: "Test Subject",
        body: "Test Body",
        destination: "karanasija8483@gmail.com",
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
        destination: "karanasija8483@gmail.com",
        attachments: [
            "testPDF.pdf", "testJPG.jpg", "testDoc.docx", "test.pdf", "test123.pdf", "Test12345.png", "test.csv", "testCSV.csv", "test.jmx", "test.png", "test.pdf"
        ]
    },
    emailWithLargeAttachment: {
        service: "email",
        subject: "Test subject",
        body: "Test body",
        destination: "karanasija8483@gmail.com",
        attachments: [
            'Video.mp4'
        ]
    },
    serviceFieldMissing: {
        destination: "karanasija8483@gmail.com",
        subject: "Test subject",
        body: "Test body"
    },
    subjectFieldMissing: {
        service: "email",
        destination: "karanasija8483@gmail.com",
        body: "Test body"
    },
    bodyFieldMissing: {
        service: "email",
        destination: "karanasija8483@gmail.com",
        subject: "Test Subject"
    },
    destinationFieldMissing: {
        service: "email",
        subject: "Test Subject",
        body: "Test Body"
    },
    subjectFieldEmpty: {
        service: "email",
        destination: "karanasija8483@gmail.com",
        body: "Test body",
        subject: ""
    },
    bodyFieldEmpty: {
        service: "email",
        destination: "karanasija8483@gmail.com",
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
        destination: "karanasija8483@gmail.com",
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
        destination: "karanasija8483@gmail.com",
        subject: "Test Subject",
        body: "Test Body",
        message: "Test message"
    },
    emailWithAdditionalField: {
        service: "email",
        destination: "karanasija8483@gmail.com",
        subject: "Test Subject",
        body: "Test Body",
        priority: "Test message"
    },
    invalidServiceValue: {
        service: "push",
        destination: "karanasija8483@gmail.com",
        subject: "Test Subject",
        body: "Test Body"
    },
    trailingCommasInDestination: {
        service: "email",
        destination: "karanasija8483@gmail.com,,",
        subject: "Test Subject",
        body: "Test Body"
    },
    uppercaseServiceValue: {
        service: "Email",
        destination: "karanasija8483@gmail.com",
        subject: "Test Subject",
        body: "Test Body"
    }
}