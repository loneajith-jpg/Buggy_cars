import { expect, test } from '../fixtures';
import { AccountPage } from '../pages/AccountPage';
import { newApiUser } from '../api/BuggyApi';

test.describe('Buggy Cars - API and UI together', () => {
  test('a user created through the API can sign in and open their profile', async ({ page, api }) => {
    const user = newApiUser();
    const created = await api.register(user);
    expect(created.status()).toBe(201);

    const account = new AccountPage(page);
    await account.goto();
    await account.login(user.username, user.password);
    // the header greets the account holder by first name
    await expect(account.greeting).toHaveText(`Hi, ${user.firstName}`);
    await account.openProfile();
    await expect(account.profileUsername).toHaveValue(user.username);
  });

  test('a user registered through the UI can be read back through the API', async ({ registrationPage, api }) => {
    const user = newApiUser('ui');
    await registrationPage.register({
      login: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      password: user.password,
    });

    const token = await api.accessToken(user.username, user.password);
    const current = await api.current(token);
    expect(current.status()).toBe(200);
    const body = await current.json();
    expect(body.firstName).toBe(user.firstName);
    expect(body.lastName).toBe(user.lastName);
  });

  test('the UI refuses a username that the API already created', async ({ registrationPage, registeredUser }) => {
    await registrationPage.fill('login', registeredUser.username);
    await registrationPage.fill('firstName', registeredUser.firstName);
    await registrationPage.fill('lastName', registeredUser.lastName);
    await registrationPage.fill('password', registeredUser.password);
    await registrationPage.fill('confirmPassword', registeredUser.password);
    await registrationPage.click('register');
    await expect(registrationPage.duplicateUserMessage).toBeVisible();
  });
});
