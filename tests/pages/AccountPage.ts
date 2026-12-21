import { expect, Locator, Page } from '@playwright/test';
import { UI_URL } from '../support/site';

export class AccountPage {
  readonly page: Page;
  readonly loginInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly profileLink: Locator;
  readonly profileUsername: Locator;
  readonly greeting: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginInput = page.locator('input[name="login"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.profileLink = page.getByRole('link', { name: 'Profile' });
    this.profileUsername = page.locator('#username');
    this.greeting = page.locator('nav').getByText(/^Hi,/);
  }

  async goto() {
    await this.page.goto(UI_URL);
  }

  async login(username: string, password: string) {
    await this.loginInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await expect(this.profileLink).toBeVisible();
  }

  async openProfile() {
    await this.profileLink.click();
    await expect(this.profileUsername).toBeVisible();
  }
}
