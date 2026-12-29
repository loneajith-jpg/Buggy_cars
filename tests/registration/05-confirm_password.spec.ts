import { expect, test } from '../fixtures';
import { UI_URL } from '../support/site';
import { RegistrationStep, runSteps } from '../support/steps';

const MISMATCH = 'Passwords do not match';

type Expected =
  | 'mismatch'
  | 'cancel-home'
  | 'cancel-then-register'
  | 'confirm-without-password'
  | 'partial-field';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
  expected: Expected;
  assertField?: { field: 'login' | 'firstName' | 'lastName' | 'password' | 'confirmPassword'; value: string };
};

// One row per scenario: the id, the scenario text, the steps that drive the form,
// and the real UI outcome to assert.
const cases: RegistrationCase[] = [
  { id: 'REG_CP_001', title: 'Checking the Confirm Password Functionality by the Input in password', steps: [{ fill: 'password', with: 'aswe' }, { fill: 'confirmPassword', with: 'ertp' }], expected: 'mismatch' },
  { id: 'REG_CP_002', title: 'Blank spaces on password and characters on confirm password', steps: [{ fill: 'password', with: '  ' }, { fill: 'confirmPassword', with: 'ertp' }], expected: 'mismatch' },
  { id: 'REG_CP_003', title: 'Checking the Functionality of the Cancel button', steps: [{ fill: 'confirmPassword', with: 'ertp' }, { click: 'cancel' }], expected: 'cancel-home' },
  { id: 'REG_CP_004', title: 'Checking the Functionality of the Cancel button', steps: [{ click: 'register-link' }, { fill: 'login', with: 'smart' }], expected: 'partial-field', assertField: { field: 'login', value: 'smart' } },
  { id: 'REG_CP_005', title: 'Input for First_name', steps: [{ fill: 'firstName', with: 'kumar' }], expected: 'partial-field', assertField: { field: 'firstName', value: 'kumar' } },
  { id: 'REG_CP_006', title: 'Input for Last_name', steps: [{ fill: 'lastName', with: 'b' }], expected: 'partial-field', assertField: { field: 'lastName', value: 'b' } },
  { id: 'REG_CP_007', title: 'Input for Password', steps: [{ fill: 'password', with: 'Kumar@123' }], expected: 'partial-field', assertField: { field: 'password', value: 'Kumar@123' } },
  { id: 'REG_CP_008', title: 'Input for Confirm_Password', steps: [{ fill: 'confirmPassword', with: 'Kumar@123' }], expected: 'confirm-without-password', assertField: { field: 'confirmPassword', value: 'Kumar@123' } },
  { id: 'REG_CP_009', title: 'Click on Cancel and Register Button', steps: [{ click: 'cancel' }, { click: 'register-link' }], expected: 'cancel-then-register' },
];

test.describe('Buggy cars - Registration: Confirm password', () => {
  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      await runSteps(registrationPage, testCase.steps);

      const mismatchMessage = registrationPage.validationMessages('confirmPassword').filter({ hasText: MISMATCH });

      if (testCase.expected === 'mismatch') {
        // Fill valid remaining fields so Register stays disabled solely because passwords differ.
        await registrationPage.fill('login', 'probeuser');
        await registrationPage.fill('firstName', 'Probe');
        await registrationPage.fill('lastName', 'Tester');
        await expect(mismatchMessage).toBeVisible();
        await expect(registrationPage.registerButton).toBeDisabled();
      } else if (testCase.expected === 'cancel-home') {
        await expect(registrationPage.page).toHaveURL(new RegExp(`^${UI_URL}/?$`));
        await expect(registrationPage.registerLink).toBeVisible();
      } else if (testCase.expected === 'cancel-then-register') {
        await expect(registrationPage.page).toHaveURL(/\/register\/?$/);
        await expect(registrationPage.loginInput).toBeVisible();
        await expect(registrationPage.registerButton).toBeDisabled();
      } else if (testCase.expected === 'confirm-without-password') {
        await expect(registrationPage.confirmPasswordInput).toHaveValue(testCase.assertField!.value);
        await expect(mismatchMessage).toBeVisible();
        await expect(registrationPage.registerButton).toBeDisabled();
      } else if (testCase.expected === 'partial-field' && testCase.assertField) {
        const inputMap = {
          login: registrationPage.loginInput,
          firstName: registrationPage.firstNameInput,
          lastName: registrationPage.lastNameInput,
          password: registrationPage.passwordInput,
          confirmPassword: registrationPage.confirmPasswordInput,
        };
        await expect(inputMap[testCase.assertField.field]).toHaveValue(testCase.assertField.value);
        await expect(registrationPage.registerButton).toBeDisabled();
      }

      await registrationPage.screenshot(testCase.id);
    });
  }
});
