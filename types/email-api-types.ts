
export interface AttachmentObject {
  fileName: string;
  url: string;
  size?: number;
}

export type Attachment = string | AttachmentObject;

export interface EmailPayload {
  service?: string;
  subject?: string;
  body?: string;
  destination?: string;
  cc?: string;
  bcc?: string;
  attachments?: Attachment[];
  message?: string;
  priority?: string;
}

export interface PresignedFields {
  [key: string]: string;
}

export interface PresignedUrl {
  url: string;
  fields: PresignedFields;
}

export interface PreSignedUrlWrapper {
  s3: PresignedUrl;
}

export interface DeliveryStatusResponse {
  data: {
    deliveryStatus: string;
  };
}
export type Fixtures = {
  accessToken: string;
};

