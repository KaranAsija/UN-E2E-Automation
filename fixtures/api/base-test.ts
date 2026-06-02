import { test as base, request } from '@playwright/test';
import { getCredentials, properties } from '../../config/properties';
import { Fixtures } from '../../types/email-api-types';



export const test = base.extend<{}, Fixtures>({
  accessToken: [
    async ({}, use) => {
    const apiContext = await request.newContext({
      baseURL: properties.apiBaseURL
    });
    const response = await apiContext.post(`/login`, {
      data: getCredentials()
    });
    if(!response.ok()){
      throw new Error(`Login failed: ${response.status()}`);
    }

    const body = await response.json();
    console.log(body);
    const token = body.data.accessToken;
    if (!token) {
      throw new Error("Access token missing in login response");
    }

    await use(token);

  },
  { scope: "worker" }
]
});

export { expect } from '@playwright/test';
// import { test as base, request } from '@playwright/test';
// import { getCredentials, properties } from '../../config/properties';
// import { Fixtures } from '../../types/email-api-types';

// export const test = base.extend<{}, Fixtures>({
//   accessToken: [
//     async ({}, use) => {
//       const apiContext = await request.newContext({
//         baseURL: properties.apiBaseURL
//       });

//       const response = await apiContext.post(`/login`, {
//         data: getCredentials()
//       });
//       console.log('Status:', response.status());
//       console.log('Status Text:', response.statusText());
//       console.log('Headers:', response.headers());

//       let rawBody = await response.text();
//       console.log('Raw body length:', rawBody.length);
//       console.log('Raw body:', JSON.stringify(rawBody)); // JSON.stringify reveals hidden charsconsole.log('Final URL:', response.url());
//       console.log('Credentials:', JSON.stringify(getCredentials()));
//       console.log('Base URL:', properties.apiBaseURL);

//       if (!response.ok()) {
//         const errorText = await response.text();
//         throw new Error(`Login failed: ${response.status()} - ${errorText}`);
//       }

//       // Safely read raw text first, then parse
//       rawBody = await response.text();

//       if (!rawBody || rawBody.trim() === '') {
//         throw new Error(`Login response body is empty (status: ${response.status()})`);
//       }

//       let body: any;
//       try {
//         body = JSON.parse(rawBody);
//       } catch (e) {
//         throw new Error(`Login response is not valid JSON: ${rawBody}`);
//       }

//       console.log(body);

//       const token = body?.data?.accessToken;
//       if (!token) {
//         throw new Error(`Access token missing in login response. Body: ${JSON.stringify(body)}`);
//       }

//       await use(token);
//     },
//     { scope: "worker" }
//   ]
// });

// export { expect } from '@playwright/test';