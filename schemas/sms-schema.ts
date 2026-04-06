export const smsAcceptedResponseSchema = {
    type: "object",
    properties: {
        status: {
            type: "string",
            const: "accepted"
        },
        success: {
            type: "boolean",
            const: true
        },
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

