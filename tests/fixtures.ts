import { test as base, expect } from '@playwright/test';
import { BuggyApi, ApiUser, newApiUser } from './api/BuggyApi';
import { RegistrationPage } from './pages/RegistrationPage';

type Fixtures = {
  registrationPage: RegistrationPage;
  api: BuggyApi;
  registeredUser: ApiUser & { token: string };
};

export const test = base.extend<Fixtures>({
  registrationPage: async ({ page }, use) => {
    const registrationPage = new RegistrationPage(page);
    await registrationPage.goto();
    await use(registrationPage);
  },

  // context.request keeps the browser's identity, so the API gateway does not reject it
  api: async ({ context }, use) => {
    await use(new BuggyApi(context.request));
  },

  registeredUser: async ({ api }, use) => {
    const user = newApiUser();
    const response = await api.register(user);
    expect(response.status(), 'API registration should succeed').toBe(201);
    const token = await api.accessToken(user.username, user.password);
    await use({ ...user, token });
  },
});

export { expect };
