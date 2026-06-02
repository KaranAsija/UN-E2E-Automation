export interface EmailPayload {
  from?: string;
  to?: string;
  cc?: string;
  bcc?: string;
  subject?: string;
  body?: string;
  attachments?: string[];
}

interface SubjectValidation {
  valid: string;
  exactly255: string;
  moreThan255: string;
}
interface Attachments {
  single: Record<string, string>;
  multiple: {
    validFiles: string[];
    duplicateFiles: string[];
    moreThanMaxFiles: string[];
  };
}
export interface EmailDataSchema {
  attachments: Attachments;

  payloads: {
    valid: EmailPayload[];
    invalid: EmailPayload[];
    invalidEmailFormat: EmailPayload[];

    edgeCases: {
      missingTo: EmailPayload;
      emptySubject: EmailPayload;
    };
  };

  subjectValidation: SubjectValidation;
}
