import path from 'path';
import { EmailDataSchema } from '../../types/email-types'
const file = (name: string): string => path.resolve(`test-files/${name}`);

export const EmailData: EmailDataSchema = {
  attachments: {
    single: {
      validFile: file('SamplePDF.pdf'),
      secondValidFile: file('two-truths.png'),
      largeFile: file('Video.mp4'),
      specialCharFile: file('test@!123.jpg'),
      emptyFile: file('empty.txt'),
    },

    multiple: {
      validFiles: [file('SamplePDF.pdf'), file('two-truths.png'), file('sample.exe')],

      duplicateFiles: [file('SamplePDF.pdf'), file('SamplePDF.pdf')],

      moreThanMaxFiles: [
        file('SamplePDF.pdf'),
        file('two-truths.png'),
        file('sample.exe'),
        file('empty.txt'),
        file('TestDoc.docx'),
        file('SamplePDF.pdf'),
        file('SamplePPT.pptx'),
        file('SampleCSV.csv'),
        file('SampleXLSX.xlsx'),
        file('SampleJSON.json'),
        file('TestJPG.jpg'),
        file('Screenshot.png')
      ],
    },
  },

  payloads: {
    valid: [
      {
        to: 'karanasija8483@gmail.com',
        cc: 'karanasija8483@gmail.com',
        bcc: 'karanasija8483@gmail.com',
        subject: 'Test Subject',
        body: 'Test Body',
      },

      {
        to: 'karanasija8483@gmail.com',
        subject: 'Test Subject',
        body: 'Test Body',
      },

      {
        to: 'karanasija8483@gmail.com, karanasija8483@gmail.com',
        subject: 'Test Subject',
        body: 'Test Body',
      },

      {
        to: 'karanasija8483@gmail.com',
        cc: 'karanasija8483@gmail.com, karanasija8483@gmail.com',
        subject: 'Test Subject',
        body: 'Test Body',
      },
    ],

    invalid: [
      {
        to: 'karanasija8483@gmail.com, dikshantsharma2005@gmail.com',
        subject: 'A'.repeat(256),
        body: 'Test Body',
      },

      {
        to: 'karanasija8483@gmail.com, dikshantsharma2005@gmail.com',
        subject: 'Test Subject',
      },
    ],

    invalidEmailFormat: [
      {
        subject: 'Test Subject',
        body: 'Test Body',
      },

      {
        to: 'karanasija8483@gmail',
        subject: 'Test Subject',
        body: 'Test Body',
      },

      {
        to: 'karanasija8483@gmail.com',
        cc: 'karan@a',
        subject: 'Test Subject',
        body: 'Test Body',
      },

      {
        to: 'karanasija8483@gmail.com',
        bcc: 'test@a',
        subject: 'Test Subject',
        body: 'Test Body',
      },
    ],

    edgeCases: {
      missingTo: {
        to: '',
        subject: 'Test Subject',
        body: 'Test Body',
      },

      emptySubject: {
        to: 'receiver@example.com',
        subject: '',
        body: 'Test Body',
      },
    },
  },

  subjectValidation: {
    valid: 'Test Email',
    exactly255: 'A'.repeat(255),
    moreThan255: 'A'.repeat(256),
  },
};