import { expect, test } from '../fixtures';
import { RegistrationField } from '../pages/RegistrationPage';
import { RegistrationStep, runSteps } from '../support/steps';

// Messages the site really shows / should show for the First Name field.
const REQUIRED = 'First Name is required';
const TOO_LONG = /First Name cannot be more than 50 characters/i;
const MIN_LENGTH = /First Name.*(at least|minimum|should be) \d+/i;

type Expected = 'accepted' | 'too-long' | 'required' | 'too-short';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
  expected: Expected;
};

// Values for the fields that are not under test, so the Register button state reflects
// the First Name field alone. Throwaway form data for validation only - never submitted.
const VALID_REMAINDER: Record<Exclude<RegistrationField, 'firstName'>, string> = {
  login: 'probeuser',
  lastName: 'Tester',
  password: 'Passw0rd!',
  confirmPassword: 'Passw0rd!',
};

// One row per scenario: the input, and the outcome the site must produce for it.
const cases: RegistrationCase[] = [
  { id: 'REG_FN_001', title: 'Verify error Message when Input is empty', steps: [{ fill: 'firstName', with: '   ' }], expected: 'required' },
  { id: 'REG_FN_002', title: 'Verify error Message when Input is empty and length is 10', steps: [{ fill: 'firstName', with: '          ' }], expected: 'required' },
  { id: 'REG_FN_003', title: 'Verify error Message when Input is empty and length is greater than 25 (30)', steps: [{ fill: 'firstName', with: '                              ' }], expected: 'required' },
  { id: 'REG_FN_004', title: 'Small Character less than 2', steps: [{ fill: 'firstName', with: 'g' }], expected: 'too-short' },
  { id: 'REG_FN_005', title: 'Small Character length greater than 10 less than 20', steps: [{ fill: 'firstName', with: 'gjbhfihfrertt' }], expected: 'accepted' },
  { id: 'REG_FN_006', title: 'Small Character length greater than 50', steps: [{ fill: 'firstName', with: 'gjbhfihfrerttjhfiohirhfrkfjorfrjoifjorijfhfrjefiugegiudiudheihduheiuheiufu' }], expected: 'too-long' },
  { id: 'REG_FN_007', title: 'Blank spaces + Small Character greater than 10', steps: [{ fill: 'firstName', with: 'gjbhfihfrer                 thtrg' }], expected: 'accepted' },
  { id: 'REG_FN_008', title: 'Blank spaces + Small Character greater than 50', steps: [{ fill: 'firstName', with: 'gjbhfihfrerttjhfiohirhfrkfjo                ffggttgggggggggggggggggg' }], expected: 'too-long' },
  { id: 'REG_FN_009', title: 'Capital Character with Length 10', steps: [{ fill: 'firstName', with: 'KJBFBRFHFK' }], expected: 'accepted' },
  { id: 'REG_FN_010', title: 'Capital Character greater than 50', steps: [{ fill: 'firstName', with: 'IURFRFIURHUHBSJHBAJKSHQOIHSPOSJKDJENDKJEHEOIEDJKFNRKUFHRFIOHFKJRNFJRBFIUFHGIRFHKJRHFIRFHIRU' }], expected: 'too-long' },
  { id: 'REG_FN_011', title: 'Capital Character + Empty Spaces length greater than 10', steps: [{ fill: 'firstName', with: 'IURFRFIURHUHBSJHBAJKSH          ' }], expected: 'accepted' },
  { id: 'REG_FN_012', title: 'Small + Capital Character', steps: [{ fill: 'firstName', with: 'ihfiuhfrhfEHBDIHDEHDEIHHUIF' }], expected: 'accepted' },
  { id: 'REG_FN_013', title: 'Small + Capital Character + Empty Spaces length less than 50', steps: [{ fill: 'firstName', with: 'ihfiuhfrhfEHBDIHDEHDEIHHUIF           ' }], expected: 'accepted' },
  { id: 'REG_FN_014', title: 'Numbers length 10', steps: [{ fill: 'firstName', with: '7798738377' }], expected: 'accepted' },
  { id: 'REG_FN_015', title: 'Numbers Greater than 50', steps: [{ fill: 'firstName', with: '7798738377379379039303983876687687793709382080928278627687298279879873837836784768787' }], expected: 'too-long' },
  { id: 'REG_FN_016', title: 'Small Character + Numbers greater than 20 and less than 50', steps: [{ fill: 'firstName', with: 'jnfijtitnijnt39389889fnjfn9u29u9u' }], expected: 'accepted' },
  { id: 'REG_FN_017', title: 'Small Character + Numbers greater than 50', steps: [{ fill: 'firstName', with: 'jnfijtitnijnt39389889fnjfn9u29u9uhjfirhfjrhfoirjf94ur94ioekfjoiru9irorijt09h' }], expected: 'too-long' },
  { id: 'REG_FN_018', title: 'Small Character + Capital Characters + Numbers less than 50', steps: [{ fill: 'firstName', with: 'jnfijtitKJHRHFI983993983729988JHIH' }], expected: 'accepted' },
  { id: 'REG_FN_019', title: 'Small Character + Capital Characters + Empty Spaces + Numbers Length 49', steps: [{ fill: 'firstName', with: 'jnfijtitKJHRHFI983993983729988JHIH      frfrfJFHRIFRI83739783798' }], expected: 'too-long' },
  { id: 'REG_FN_020', title: 'Accepts Special Characters or Not', steps: [{ fill: 'firstName', with: '@#$%^&*(' }], expected: 'accepted' },
  { id: 'REG_FN_021', title: 'Accepts Special Characters length greater than 20 and less than 50', steps: [{ fill: 'firstName', with: '@#$%^&*(@&^@*^@@&@&@&@(*(*&(*&*#^YGUGIUY*' }], expected: 'accepted' },
  { id: 'REG_FN_022', title: 'Special Character length greater than 50', steps: [{ fill: 'firstName', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }], expected: 'too-long' },
  { id: 'REG_FN_023', title: 'Small + Special Character length = 10', steps: [{ fill: 'firstName', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }], expected: 'too-long' },
  { id: 'REG_FN_024', title: 'Small + Special Character length greater than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirfrif@#$%^&#$%^&*jkfnjiniuhfhiuhivlmfokjijr@#$%^&$%^&*(*&%^&*(' }], expected: 'too-long' },
  { id: 'REG_FN_025', title: 'Small + Capital + Special Character less than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(#$%^' }], expected: 'accepted' },
  { id: 'REG_FN_026', title: 'Small + Capital + Special Character greater than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(#$%^ffjfrfiorjoiJDNOIFRFHIO!@#$%^&*((*@#$%^&*#@$%^&*' }], expected: 'too-long' },
  { id: 'REG_FN_027', title: 'Small + Capital + Special Characters + Numbers less than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435' }], expected: 'accepted' },
  { id: 'REG_FN_028', title: 'Small + Capital + Special Characters + Numbers greater than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii' }], expected: 'too-long' },
  { id: 'REG_FN_029', title: 'Small + Capital + Special Characters + Numbers + Empty spaces less than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435           ' }], expected: 'accepted' },
  { id: 'REG_FN_030', title: 'Small + Capital + Special Characters + Numbers + Empty spaces greater than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii              ' }], expected: 'too-long' },
  { id: 'REG_FN_031', title: 'Checking with Emojis', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎' }], expected: 'accepted' },
  { id: 'REG_FN_032', title: 'Emoji length less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎😮😁😮😁😮😁😮😮' }], expected: 'accepted' },
  { id: 'REG_FN_033', title: 'Emoji length Greater than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎😮😁😮😁😮😁😮😮🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐' }], expected: 'too-long' },
  { id: 'REG_FN_034', title: 'Emoji + Small Character less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌jbihrfoirfjofoirjforjo' }], expected: 'accepted' },
  { id: 'REG_FN_035', title: 'Emoji + Capital Character less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌JHIHIFRJRO' }], expected: 'accepted' },
  { id: 'REG_FN_036', title: 'Emoji + Capital + Small Character less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌JHIHIFRJROuifhriuhfu' }], expected: 'accepted' },
  { id: 'REG_FN_037', title: 'Emoji + Capital Character greater than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFOFJRJ😎😎😎😎😎😎😎😎😎😎😎😎😎😎' }], expected: 'too-long' },
  { id: 'REG_FN_038', title: 'Emoji + Capital + Small Character greater than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFJFRNkmkrfjrofro😎' }], expected: 'accepted' },
  { id: 'REG_FN_039', title: 'Emoji + Capital + Small Character + Numbers greater than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFJFRNkmkrfjrofro😎9404800984038483040' }], expected: 'too-long' },
  { id: 'REG_FN_040', title: 'Emoji + Capital + Small Character + Numbers less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌KRNkmkrfjrro😎94040' }], expected: 'accepted' },
];

test.describe('Buggy cars - Registration: First name', () => {
  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      const isKnownBug = testCase.expected !== 'accepted';
      const assertTimeout = isKnownBug ? { timeout: 2000 } : undefined;

      if (testCase.expected === 'required') {
        test.fail(true, 'Known site bug: whitespace-only First Name is accepted');
      } else if (testCase.expected === 'too-short') {
        test.fail(true, 'Known site bug: First Name accepts a single character (no minimum length)');
      } else if (testCase.expected === 'too-long') {
        test.fail(true, 'Known site bug: First Name has no max-length validation (> 50 chars accepted)');
      }

      await runSteps(registrationPage, testCase.steps);
      await registrationPage.blur('firstName');

      const messages = registrationPage.validationMessages('firstName');
      const required = messages.filter({ hasText: REQUIRED });

      if (testCase.expected === 'required') {
        await expect(required).toBeVisible(assertTimeout);
      } else if (testCase.expected === 'too-short') {
        await expect(messages.filter({ hasText: MIN_LENGTH })).toBeVisible(assertTimeout);
      } else if (testCase.expected === 'too-long') {
        await expect(messages.filter({ hasText: TOO_LONG })).toBeVisible(assertTimeout);
      } else {
        await expect(required).toBeHidden();
      }

      for (const [field, value] of Object.entries(VALID_REMAINDER)) {
        await registrationPage.fill(field as RegistrationField, value);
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
