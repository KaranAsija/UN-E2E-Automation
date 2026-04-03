export interface SmsPayload {
  service?: string;
  destination?: string | null;
  message?: string | number | null;
  subject?: string;
}
export interface DeliveryStatusResponse {
  data: {
    deliveryStatus: string;
  };
}