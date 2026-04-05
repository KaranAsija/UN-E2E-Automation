export const deliveryStatusResponseSchema = {
  type: "object",
  properties: {
    success: { type: "boolean", const: true },
    data: {
      type: "object",
      properties: {
        messageId: { 
            type: "string",
            format: "uuid"
        },
        deliveryStatus: {
          type: "string",
          const: "sent"
        }
      },
      required: ["messageId", "deliveryStatus"]
    }
  },
  required: ["success", "data"]
} as const;

export const errorResponseSchema = {
  type: "object",
  properties: {
    success: { type: "boolean", const: false },
    message: { type: "string" }
  },
  required: ["success", "message"],
  additionalProperties: false
} as const;
