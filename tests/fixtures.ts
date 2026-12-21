import { test as base, expect, request } from '@playwright/test';
import { BuggyApi, ApiUser, newApiUser } from './api/BuggyApi';
import { RegistrationPage } from './pages/RegistrationPage';
import { API_URL } from './support/site';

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

  api: async ({}, use) => {
    const context = await request.newContext({ baseURL: API_URL });
    await use(new BuggyApi(context));
    await context.dispose();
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
