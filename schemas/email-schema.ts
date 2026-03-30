import { JSONSchemaType } from "ajv";
export const emailAcceptedResponseSchema = {
  type: "object",
  properties: {
    status: { type: "string", const: "accepted" },
    success: { type: "boolean", const: true },
    message: {
      type: "string",
      const: "Notification request accepted and queued."
    },
    messageId: { 
        type: "string",
        format: "uuid"
    }
  },
  required: ["status", "success", "message", "messageId"],
  additionalProperties: false
} as const;
export const emailAttachmentResponseSchema = {
  type: "object",

  properties: {
    success: {
      type: "boolean",
      const: true
    },

    status: {
      type: "string",
      const: "accepted"
    },

    message: {
      type: "string",
      const: "Waiting for file upload on URL (expiry 5 mins)."
    },

    messageId: {
      type: "string",
      format: "uuid"
    },

    preSignedUrls: {
      type: "array",

      items: {
        type: "object",

        properties: {
          fileName: {
            type: "string",
            minLength: 1
          },

          s3: {
            type: "object",

            properties: {
              url: {
                type: "string",
                format: "uri"
              },

              fields: {
                type: "object",

                properties: {
                  bucket: { type: "string" },

                  "X-Amz-Algorithm": {
                    type: "string",
                    const: "AWS4-HMAC-SHA256"
                  },

                  "X-Amz-Credential": {
                    type: "string"
                  },

                  "X-Amz-Date": {
                    type: "string"
                  },

                  key: {
                    type: "string"
                  },

                  Policy: {
                    type: "string"
                  },

                  "X-Amz-Signature": {
                    type: "string"
                  }
                },

                required: [
                  "bucket",
                  "X-Amz-Algorithm",
                  "X-Amz-Credential",
                  "X-Amz-Date",
                  "key",
                  "Policy",
                  "X-Amz-Signature"
                ],

                additionalProperties: false
              }
            },

            required: ["url", "fields"],
            additionalProperties: false
          }
        },

        required: ["fileName", "s3"],
        additionalProperties: false
      }
    }
  },

  required: [
    "success",
    "status",
    "message",
    "preSignedUrls",
    "messageId"
  ],

  additionalProperties: false
} as const;

