import { expect, test } from '../fixtures';
import { RegistrationField } from '../pages/RegistrationPage';
import { RegistrationStep, runSteps } from '../support/steps';

// Message the site renders for an empty Password field.
const REQUIRED = 'Password is required';

type Expected = 'accepted' | 'required' | 'weak';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
  expected: Expected;
};

// Values for the fields that are not under test. confirmPassword mirrors the password
// under test so the Register button reflects password rules, not a mismatch.
// Throwaway form data for validation only - never submitted.
const VALID_REMAINDER: Record<Exclude<RegistrationField, 'password' | 'confirmPassword'>, string> = {
  login: 'probeuser',
  firstName: 'Probe',
  lastName: 'Tester',
};

// One row per scenario: the input, and the outcome the site must produce for it.
const cases: RegistrationCase[] = [
  { id: 'REG_P_001', title: 'Verify error Message when Input is empty', steps: [{ fill: 'password', with: '   ' }], expected: 'required' },
  { id: 'REG_P_002', title: 'Input is Empty at the length of 10', steps: [{ fill: 'password', with: '          ' }], expected: 'required' },
  { id: 'REG_P_003', title: 'Input is Empty greater than 20', steps: [{ fill: 'password', with: '                               ' }], expected: 'required' },
  { id: 'REG_P_004', title: 'Input by blank spaces + small Character length of 10', steps: [{ fill: 'password', with: '     jetsw' }], expected: 'weak' },
  { id: 'REG_P_005', title: 'Input by blank spaces + small Character of length Greater than 10', steps: [{ fill: 'password', with: 'jetyuikjhfihfirhfoirofhoifopsw' }], expected: 'weak' },
  { id: 'REG_P_006', title: 'Small Characters length less than 5', steps: [{ fill: 'password', with: 'jetyuikjhf' }], expected: 'weak' },
  { id: 'REG_P_007', title: 'Small Characters length greater than 20', steps: [{ fill: 'password', with: 'jetyuikjhjirhrhfuhrfifhidiejiehiuuudeduhf' }], expected: 'weak' },
  { id: 'REG_P_008', title: 'Capital Characters length lesser than 10', steps: [{ fill: 'password', with: 'ASDFQWER' }], expected: 'weak' },
  { id: 'REG_P_009', title: 'Capital Characters length greater than 10', steps: [{ fill: 'password', with: 'ASDFQWFORIJIRJORJIRJROIJROIIER' }], expected: 'weak' },
  { id: 'REG_P_010', title: 'Capital + Small Characters at the length of 8', steps: [{ fill: 'password', with: 'agsJDJEUEN' }], expected: 'weak' },
  { id: 'REG_P_011', title: 'Capital + Small Characters at the length of 20', steps: [{ fill: 'password', with: 'agjhiehesJDJEUKJEBDEDHIEHDIOEHEN' }], expected: 'weak' },
  { id: 'REG_P_012', title: 'Capital + Small Character + Blank Spaces at the length less than 10', steps: [{ fill: 'password', with: 'ASsddAd  ' }], expected: 'weak' },
  { id: 'REG_P_013', title: 'Capital + Small Character + Blank Spaces at the length greater than 10', steps: [{ fill: 'password', with: 'ASsddAdashAQSWS         ' }], expected: 'weak' },
  { id: 'REG_P_014', title: 'Special Character length of 10', steps: [{ fill: 'password', with: '!@#$$%^&*()' }], expected: 'weak' },
  { id: 'REG_P_015', title: 'Special Character length greater than of 10', steps: [{ fill: 'password', with: '!@#$$%^&#$%^&*(#$%^&*(#$%^&**()' }], expected: 'weak' },
  { id: 'REG_P_016', title: 'Small + Special Character length less than 10', steps: [{ fill: 'password', with: 'ghhdd@#$%^' }], expected: 'weak' },
  { id: 'REG_P_017', title: 'Small + Special Character length greater than 10', steps: [{ fill: 'password', with: 'ghhdd@#$%@#$%^#$%^&*hbfrhffjo@#$%^&*^' }], expected: 'weak' },
  { id: 'REG_P_018', title: 'Capital + Special Character length lesser than 10', steps: [{ fill: 'password', with: 'JRIJFR@#$%' }], expected: 'weak' },
  { id: 'REG_P_019', title: 'Capital + Special Character length greater than 10', steps: [{ fill: 'password', with: 'JIUFHHFRHIJ@#$%^&*KFMRKFFNFNJN@#$%^&*(' }], expected: 'weak' },
  { id: 'REG_P_020', title: 'Numbers + Special Character length lesser than 10', steps: [{ fill: 'password', with: '6262#$%^' }], expected: 'weak' },
  { id: 'REG_P_021', title: 'Numbers + Special Character length greater than 10', steps: [{ fill: 'password', with: '6262#$%^87627287@#$%^&*($%^&*($%^87633687' }], expected: 'weak' },
  { id: 'REG_P_022', title: 'Small + Capital + Special Characters + Numbers less than 10', steps: [{ fill: 'password', with: 'jnfDHEU!@1' }], expected: 'accepted' },
  { id: 'REG_P_023', title: 'Small + Capital + Special Characters + Numbers greater than 10', steps: [{ fill: 'password', with: 'jnfDHEU!@1fbrfiurJNRNUR!@#$%^&*787282' }], expected: 'accepted' },
  { id: 'REG_P_024', title: 'Emojis of length 10', steps: [{ fill: 'password', with: '🏆⚡🏆🏆🏆' }], expected: 'weak' },
  { id: 'REG_P_025', title: 'Emojis of length greater than 10', steps: [{ fill: 'password', with: '🏆⚡🏆🏆🏆🙌😮🔥🔥🔥🔥' }], expected: 'weak' },
  { id: 'REG_P_026', title: 'Small + Capital + Special Character + Number + Blank spaces less than 10', steps: [{ fill: 'password', with: 'asW@#3  ' }], expected: 'weak' },
  { id: 'REG_P_027', title: 'Small + Capital + Special Character + Number + Blank spaces greater than 10', steps: [{ fill: 'password', with: 'asW@#3jededUDUEHIDH!@#$%^&9393983' }], expected: 'accepted' },
  { id: 'REG_P_028', title: 'Small Character + Emoji of length 10', steps: [{ fill: 'password', with: 'asffg🖐🖐🖐😉' }], expected: 'weak' },
  { id: 'REG_P_029', title: 'Small Character + Emoji of length greater than 10', steps: [{ fill: 'password', with: 'asffdeffrfrfuhidhiejdeoijg🖐🖐🖐😉' }], expected: 'weak' },
  { id: 'REG_P_030', title: 'Capital Character + Emoji of length lesser than 10', steps: [{ fill: 'password', with: 'ASD🖐🖐😉' }], expected: 'weak' },
  { id: 'REG_P_031', title: 'Capital Character + Emoji of length greater than 10', steps: [{ fill: 'password', with: 'ASDJIHFHRFIOF🏆🏆🏆🙌🖐🖐😉' }], expected: 'weak' },
  { id: 'REG_P_032', title: 'Numbers + Emoji of length lesser than 10', steps: [{ fill: 'password', with: '6387🏆😉' }], expected: 'weak' },
  { id: 'REG_P_033', title: 'Numbers + Emoji of length greater than 10', steps: [{ fill: 'password', with: '6387343443e🏆😉😂😂😂😂😂😂' }], expected: 'weak' },
  { id: 'REG_P_034', title: 'Numbers + Emoji of length greater than 10', steps: [{ fill: 'password', with: '🏆😉!@#$' }], expected: 'weak' },
  { id: 'REG_P_035', title: 'Numbers + Emoji of length greater than 10', steps: [{ fill: 'password', with: '🏆😉⚡⚡⚡⚡😮!@#$@#$%^&*(' }], expected: 'weak' },
  { id: 'REG_P_036', title: 'Blank spaces + Emoji of length lesser than 10', steps: [{ fill: 'password', with: '   🔥🔥🔥🔥' }], expected: 'weak' },
  { id: 'REG_P_037', title: 'Blank spaces + Emoji of length greater than 10', steps: [{ fill: 'password', with: '   🔥🔥🔥🔥🙌🙌🙌🙌😂🙌' }], expected: 'weak' },
  { id: 'REG_P_038', title: 'Small + Capital + Special + Numbers + Emoji at length less than 10', steps: [{ fill: 'password', with: ' aA#3🖐🏆😉⚡' }], expected: 'accepted' },
  { id: 'REG_P_039', title: 'Small + Capital + Special + Numbers + Emoji at length greater than 10', steps: [{ fill: 'password', with: ' aA#3222@#$@🖐🏆😉⚡🔥🔥🔥😮🔥' }], expected: 'accepted' },
];

test.describe('Buggy cars - Registration: Password', () => {
  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      const isKnownBug = testCase.expected !== 'accepted';
      const assertTimeout = isKnownBug ? { timeout: 2000 } : undefined;

      if (testCase.expected === 'required') {
        test.fail(true, 'Known site bug: whitespace-only Password is accepted by the form');
      } else if (testCase.expected === 'weak') {
        test.fail(true, 'Known site bug: no client-side password strength validation on the form');
      }

      const passwordStep = testCase.steps.find((s): s is { fill: 'password'; with: string } => 'fill' in s && s.fill === 'password');
      await runSteps(registrationPage, testCase.steps);
      await registrationPage.blur('password');

      const messages = registrationPage.validationMessages('password');
      const required = messages.filter({ hasText: REQUIRED });

      if (testCase.expected === 'required') {
        await expect(required).toBeVisible(assertTimeout);
      } else {
        await expect(required).toBeHidden();
      }

      for (const [field, value] of Object.entries(VALID_REMAINDER)) {
        await registrationPage.fill(field as RegistrationField, value);
      }
      if (passwordStep) {
        await registrationPage.fill('confirmPassword', passwordStep.with);
      }

      if (testCase.expected === 'accepted') {
        await expect(registrationPage.registerButton).toBeEnabled();
      } else {
        await expect(registrationPage.registerButton).toBeDisabled(assertTimeout);
      }

      await registrationPage.screenshot(testCase.id);
    });
  }
});
