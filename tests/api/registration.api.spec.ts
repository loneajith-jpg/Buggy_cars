import { expect, test } from '../fixtures';
import { newApiUser } from './BuggyApi';
import { DIABLO_MODEL_ID, LAMBORGHINI_MAKE_ID } from '../support/site';

test.describe('Buggy Cars API - catalogue', () => {
  test('GET /dashboard returns the popular make and model', async ({ api }) => {
    const response = await api.dashboard();
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.make.name).toBe('Lamborghini');
    expect(body.model.name).toBeTruthy();
  });

  test('GET /models returns a paginated list', async ({ api }) => {
    const response = await api.models(1);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.totalPages).toBeGreaterThan(0);
    expect(body.models.length).toBeGreaterThan(0);
  });

  test('GET /makes/{id} returns the Lamborghini make', async ({ api }) => {
    const response = await api.make(LAMBORGHINI_MAKE_ID);
    expect(response.status()).toBe(200);
    expect((await response.json()).name).toBe('Lamborghini');
  });
});

test.describe('Buggy Cars API - registration and tokens', () => {
  test('POST /users creates a new user', async ({ api }) => {
    const response = await api.register(newApiUser());
    expect(response.status()).toBe(201);
  });

  test('POST /users rejects a username that already exists', async ({ api, registeredUser }) => {
    const response = await api.register(registeredUser);
    expect(response.status()).toBe(400);
    expect(await response.text()).toContain('UsernameExistsException');
  });

  test('POST /oauth/token issues a token for valid credentials', async ({ api, registeredUser }) => {
    const response = await api.token(registeredUser.username, registeredUser.password);
    expect(response.status()).toBe(200);
    expect((await response.json()).access_token).toBeTruthy();
  });

  test('POST /oauth/token rejects a wrong password', async ({ api, registeredUser }) => {
    const response = await api.token(registeredUser.username, 'WrongPass1!');
    expect(response.status()).toBe(401);
  });
});

test.describe('Buggy Cars API - authenticated endpoints', () => {
  test('GET /users/current returns the signed-in user', async ({ api, registeredUser }) => {
    const response = await api.current(registeredUser.token);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.firstName).toBe(registeredUser.firstName);
    expect(body.lastName).toBe(registeredUser.lastName);
  });

  test('GET /users/current is rejected without a token', async ({ api }) => {
    const response = await api.current();
    expect(response.status()).toBe(401);
  });

  test('GET /users/profile returns the signed-in profile', async ({ api, registeredUser }) => {
    const response = await api.profile(registeredUser.token);
    expect(response.status()).toBe(200);
    expect((await response.json()).username).toBe(registeredUser.username);
  });

  test('POST /models/{id}/vote is accepted for a signed-in user', async ({ api, registeredUser }) => {
    const response = await api.vote(DIABLO_MODEL_ID, `automation ${Date.now()}`, registeredUser.token);
    expect(response.status()).toBe(200);
  });

  test('POST /models/{id}/vote is rejected without a token', async ({ api }) => {
    const response = await api.vote(DIABLO_MODEL_ID, 'anonymous vote');
    expect(response.status()).toBe(401);
  });
});
