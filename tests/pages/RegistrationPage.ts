import { expect, Locator, Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { UI_URL } from '../support/site';

export type RegistrationField = 'login' | 'firstName' | 'lastName' | 'password' | 'confirmPassword';
export type RegistrationButton = 'register' | 'cancel' | 'register-link';

export type NewRegistration = {
  login: string;
  firstName: string;
  lastName: string;
  password: string;
};

const screenshotDir = path.join(__dirname, '..', 'registration', 'screenshots');

const FIELD_IDS: Record<RegistrationField, string> = {
  login: 'username',
  firstName: 'firstName',
  lastName: 'lastName',
  password: 'password',
  confirmPassword: 'confirmPassword',
};

export class RegistrationPage {
  readonly page: Page;
  readonly loginInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly cancelButton: Locator;
  readonly registerLink: Locator;
  readonly successMessage: Locator;
  readonly duplicateUserMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginInput = page.locator('#username');
    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.passwordInput = page.locator('#password');
    this.confirmPasswordInput = page.locator('#confirmPassword');
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.registerLink = page.getByRole('link', { name: 'Register' });
    this.successMessage = page.getByText('Registration is successful');
    this.duplicateUserMessage = page.getByText(/UsernameExistsException/);
  }

  async goto() {
    await this.page.goto(`${UI_URL}/register`);
    await expect(this.loginInput).toBeVisible();
  }

  async openFromHome() {
    await this.page.goto(UI_URL);
    await this.registerLink.click();
    await expect(this.page).toHaveURL(/\/register\/?$/);
    await expect(this.loginInput).toBeVisible();
  }

  async fill(field: RegistrationField, value: string) {
    await this.locatorFor(field).fill(value);
  }

  async click(button: RegistrationButton) {
    if (button === 'register') return this.registerButton.click();
    if (button === 'cancel') return this.cancelButton.click();
    return this.registerLink.click();
  }

  async register(user: NewRegistration) {
    await this.fill('login', user.login);
    await this.fill('firstName', user.firstName);
    await this.fill('lastName', user.lastName);
    await this.fill('password', user.password);
    await this.fill('confirmPassword', user.password);
    await this.click('register');
    await expect(this.successMessage).toBeVisible();
  }

  async screenshot(name: string) {
    fs.mkdirSync(screenshotDir, { recursive: true });
    await this.page.screenshot({ path: path.join(screenshotDir, `${name}.png`) });
  }

  // The form renders its validation messages as siblings of the input.
  validationMessages(field: RegistrationField): Locator {
    return this.page.locator(`#${FIELD_IDS[field]} ~ .alert-danger`);
  }

  async blur(field: RegistrationField) {
    await this.locatorFor(field).blur();
  }

  private locatorFor(field: RegistrationField): Locator {
    return this.page.locator(`#${FIELD_IDS[field]}`);
  }
}
