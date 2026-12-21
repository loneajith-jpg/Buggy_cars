import { APIRequestContext, APIResponse, request } from '@playwright/test';
import { API_URL } from '../support/site';

export type ApiUser = {
  username: string;
  firstName: string;
  lastName: string;
  password: string;
};

const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });

export class BuggyApi {
  constructor(private readonly ctx: APIRequestContext) {}

  static async create(): Promise<BuggyApi> {
    return new BuggyApi(await request.newContext({ baseURL: API_URL }));
  }

  dispose() {
    return this.ctx.dispose();
  }

  register(user: ApiUser): Promise<APIResponse> {
    return this.ctx.post('/users', { data: { ...user, confirmPassword: user.password } });
  }

  token(username: string, password: string): Promise<APIResponse> {
    return this.ctx.post('/oauth/token', { form: { grant_type: 'password', username, password } });
  }

  async accessToken(username: string, password: string): Promise<string> {
    const response = await this.token(username, password);
    if (!response.ok()) {
      throw new Error(`Token request failed (${response.status()}): ${await response.text()}`);
    }
    return (await response.json()).access_token;
  }

  current(token: string): Promise<APIResponse> {
    return this.ctx.get('/users/current', { headers: bearer(token) });
  }

  profile(token: string): Promise<APIResponse> {
    return this.ctx.get('/users/profile', { headers: bearer(token) });
  }

  dashboard(): Promise<APIResponse> {
    return this.ctx.get('/dashboard');
  }

  models(page = 1): Promise<APIResponse> {
    return this.ctx.get('/models', { params: { page } });
  }

  make(makeId: string): Promise<APIResponse> {
    return this.ctx.get(`/makes/${makeId}`, { params: { modelsPage: 1 } });
  }

  vote(modelId: string, token: string, comment: string): Promise<APIResponse> {
    return this.ctx.post(`/models/${encodeURIComponent(modelId)}/vote`, {
      headers: bearer(token),
      data: { comment },
    });
  }
}

export function newApiUser(prefix = 'pw'): ApiUser {
  const username = `${prefix}${Date.now()}${Math.floor(Math.random() * 100)}`;
  return { username, firstName: 'Open', lastName: 'Hands', password: 'Passw0rd!' };
}
