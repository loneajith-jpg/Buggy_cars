import { expect, test } from '../fixtures';
import { RegistrationStep, runSteps } from '../support/steps';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
};

// One row per scenario: the id, the scenario text, and the steps that drive the form.
const cases: RegistrationCase[] = [
  { id: 'REG_CP_001', title: 'Checking the Confirm Password Functionality by the Input in password', steps: [{ fill: 'password', with: 'aswe' }, { fill: 'confirmPassword', with: 'ertp' }] },
  { id: 'REG_CP_002', title: 'Blank spaces on password and characters on confirm password', steps: [{ fill: 'password', with: '  ' }, { fill: 'confirmPassword', with: 'ertp' }] },
  { id: 'REG_CP_003', title: 'Checking the Functionality of the Cancel button', steps: [{ fill: 'confirmPassword', with: 'ertp' }, { click: 'cancel' }] },
  { id: 'REG_CP_004', title: 'Checking the Functionality of the Cancel button', steps: [{ click: 'register-link' }, { fill: 'login', with: 'smart' }] },
  { id: 'REG_CP_005', title: 'Input for First_name', steps: [{ fill: 'firstName', with: 'kumar' }] },
  { id: 'REG_CP_006', title: 'Input for Last_name', steps: [{ fill: 'lastName', with: 'b' }] },
  { id: 'REG_CP_007', title: 'Input for Password', steps: [{ fill: 'password', with: 'Kumar@123' }] },
  { id: 'REG_CP_008', title: 'Input for Confirm_Password', steps: [{ fill: 'confirmPassword', with: 'Kumar@123' }] },
  { id: 'REG_CP_009', title: 'Click on Cancel and Register Button', steps: [{ click: 'cancel' }, { click: 'register-link' }] },
];

test.describe('Buggy cars - Registration: Confirm password', () => {

  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      await runSteps(registrationPage, testCase.steps);
      await registrationPage.screenshot(testCase.id);
    });
  }
});
