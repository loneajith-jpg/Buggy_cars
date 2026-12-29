import { expect, test } from '../fixtures';
import { RegistrationField } from '../pages/RegistrationPage';
import { RegistrationStep, runSteps } from '../support/steps';

// Expected messages for the Last Name field.
// Note: the live site wrongly shows "First Name is required" under #lastName.
const REQUIRED = 'Last Name is required';
const TOO_LONG = /Last Name cannot be more than 50 characters/i;
const MIN_LENGTH = /Last Name.*(at least|minimum|should be) \d+/i;

type Expected = 'accepted' | 'too-long' | 'required' | 'too-short';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
  expected: Expected;
};

// Values for the fields that are not under test, so the Register button state reflects
// the Last Name field alone. Throwaway form data for validation only - never submitted.
const VALID_REMAINDER: Record<Exclude<RegistrationField, 'lastName'>, string> = {
  login: 'probeuser',
  firstName: 'Probe',
  password: 'Passw0rd!',
  confirmPassword: 'Passw0rd!',
};

// One row per scenario: the input, and the outcome the site must produce for it.
const cases: RegistrationCase[] = [
  { id: 'REG_LN_001', title: 'Verify error Message when Input is empty', steps: [{ fill: 'lastName', with: '   ' }], expected: 'required' },
  { id: 'REG_LN_002', title: 'Verify error Message when Input is Empty and length is 10', steps: [{ fill: 'lastName', with: '   ' }], expected: 'required' },
  { id: 'REG_LN_003', title: 'Verify error Message when Input is empty and length is 10', steps: [{ fill: 'lastName', with: '          ' }], expected: 'required' },
  { id: 'REG_LN_004', title: 'Small Character less than 2', steps: [{ fill: 'lastName', with: 'g' }], expected: 'too-short' },
  { id: 'REG_LN_005', title: 'Small Character length greater than 10 less than 20', steps: [{ fill: 'lastName', with: 'gjbhfihfrertt' }], expected: 'accepted' },
  { id: 'REG_LN_006', title: 'Small Character length greater than 50', steps: [{ fill: 'lastName', with: 'gjbhfihfrerttjhfiohirhfrkfjorfrjoifjorijfhfrjefiugegiudiudheihduheiuheiufu' }], expected: 'too-long' },
  { id: 'REG_LN_007', title: 'Blank spaces + Small Character greater than 10', steps: [{ fill: 'lastName', with: 'gjbhfihfrer                 thtrg' }], expected: 'accepted' },
  { id: 'REG_LN_008', title: 'Blank spaces + Small Character greater than 50', steps: [{ fill: 'lastName', with: 'gjbhfihfrerttjhfiohirhfrkfjo                ffggttgggggggggggggggggg' }], expected: 'too-long' },
  { id: 'REG_LN_009', title: 'Capital Character with Length 10', steps: [{ fill: 'lastName', with: 'KJBFBRFHFK' }], expected: 'accepted' },
  { id: 'REG_LN_010', title: 'Capital Character greater than 50', steps: [{ fill: 'lastName', with: 'IURFRFIURHUHBSJHBAJKSHQOIHSPOSJKDJENDKJEHEOIEDJKFNRKUFHRFIOHFKJRNFJRBFIUFHGIRFHKJRHFIRFHIRU' }], expected: 'too-long' },
  { id: 'REG_LN_011', title: 'Capital Character + Empty Spaces length greater than 10', steps: [{ fill: 'lastName', with: 'IURFRFIURHUHBSJHBAJKSH          ' }], expected: 'accepted' },
  { id: 'REG_LN_012', title: 'Small + Capital Character', steps: [{ fill: 'lastName', with: 'ihfiuhfrhfEHBDIHDEHDEIHHUIF' }], expected: 'accepted' },
  { id: 'REG_LN_013', title: 'Small + Capital Character + Empty Spaces length less than 50', steps: [{ fill: 'lastName', with: 'ihfiuhfrhfEHBDIHDEHDEIHHUIF           ' }], expected: 'accepted' },
  { id: 'REG_LN_014', title: 'Numbers length 10', steps: [{ fill: 'lastName', with: '7798738377' }], expected: 'accepted' },
  { id: 'REG_LN_015', title: 'Numbers Greater than 50', steps: [{ fill: 'lastName', with: '7798738377379379039303983876687687793709382080928278627687298279879873837836784768787' }], expected: 'too-long' },
  { id: 'REG_LN_016', title: 'Small Character + Numbers greater than 20 and less than 50', steps: [{ fill: 'lastName', with: 'jnfijtitnijnt39389889fnjfn9u29u9u' }], expected: 'accepted' },
  { id: 'REG_LN_017', title: 'Small Character + Numbers greater than 50', steps: [{ fill: 'lastName', with: 'jnfijtitnijnt39389889fnjfn9u29u9uhjfirhfjrhfoirjf94ur94ioekfjoiru9irorijt09h' }], expected: 'too-long' },
  { id: 'REG_LN_018', title: 'Small Character + Capital Characters + Numbers less than 50', steps: [{ fill: 'lastName', with: 'jnfijtitKJHRHFI983993983729988JHIH' }], expected: 'accepted' },
  { id: 'REG_LN_019', title: 'Small Character + Capital Characters + Empty Spaces + Numbers Length 49', steps: [{ fill: 'lastName', with: 'jnfijtitKJHRHFI983993983729988JHIH      frfrfJFHRIFRI83739783798' }], expected: 'too-long' },
  { id: 'REG_LN_020', title: 'Accepts Special Characters or Not', steps: [{ fill: 'lastName', with: '@#$%^&*(' }], expected: 'accepted' },
  { id: 'REG_LN_021', title: 'Accepts Special Characters length greater than 20 and less than 50', steps: [{ fill: 'lastName', with: '@#$%^&*(@&^@*^@@&@&@&@(*(*&(*&*#^YGUGIUY*' }], expected: 'accepted' },
  { id: 'REG_LN_022', title: 'Special Character length greater than 50', steps: [{ fill: 'lastName', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }], expected: 'too-long' },
  { id: 'REG_LN_023', title: 'Small + Special Character length = 10', steps: [{ fill: 'lastName', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }], expected: 'too-long' },
  { id: 'REG_LN_024', title: 'Small + Special Character length greater than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirfrif@#$%^&#$%^&*jkfnjiniuhfhiuhivlmfokjijr@#$%^&$%^&*(*&%^&*(' }], expected: 'too-long' },
  { id: 'REG_LN_025', title: 'Small + Capital + Special Character less than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(#$%^' }], expected: 'accepted' },
  { id: 'REG_LN_026', title: 'Small + Capital + Special Character greater than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(#$%^ffjfrfiorjoiJDNOIFRFHIO!@#$%^&*((*@#$%^&*#@$%^&*' }], expected: 'too-long' },
  { id: 'REG_LN_027', title: 'Small + Capital + Special Characters + Numbers less than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435' }], expected: 'accepted' },
  { id: 'REG_LN_028', title: 'Small + Capital + Special Characters + Numbers greater than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii' }], expected: 'too-long' },
  { id: 'REG_LN_029', title: 'Small + Capital + Special Characters + Numbers less than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii' }], expected: 'too-long' },
  { id: 'REG_LN_030', title: 'Small + Capital + Special Characters + Numbers + Empty spaces greater than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii              ' }], expected: 'too-long' },
  { id: 'REG_LN_031', title: 'Checking with Emojis', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎' }], expected: 'accepted' },
  { id: 'REG_LN_032', title: 'Emoji length less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎😮😁😮😁😮😁😮😮' }], expected: 'accepted' },
  { id: 'REG_LN_033', title: 'Emoji length Greater than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎😮😁😮😁😮😁😮😮🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐' }], expected: 'too-long' },
  { id: 'REG_LN_034', title: 'Emoji + Small Character less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌jbihrfoirfjofoirjforjo' }], expected: 'accepted' },
  { id: 'REG_LN_035', title: 'Emoji + Capital Character less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌JHIHIFRJRO' }], expected: 'accepted' },
  { id: 'REG_LN_036', title: 'Emoji + Capital + Small Character less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌JHIHIFRJROuifhriuhfu' }], expected: 'accepted' },
  { id: 'REG_LN_037', title: 'Emoji + Capital Character greater than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFOFJRJ😎😎😎😎😎😎😎😎😎😎😎😎😎😎' }], expected: 'too-long' },
  { id: 'REG_LN_038', title: 'Emoji + Capital + Small Character greater than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFJFRNkmkrfjrofro😎' }], expected: 'accepted' },
  { id: 'REG_LN_039', title: 'Emoji + Capital + Small Character + Numbers greater than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFJFRNkmkrfjrofro😎9404800984038483040' }], expected: 'too-long' },
  { id: 'REG_LN_040', title: 'Emoji + Capital + Small Character + Numbers less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌KRNkmkrfjrro😎94040' }], expected: 'accepted' },
];

test.describe('Buggy cars - Registration: Last name', () => {
  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      const isKnownBug = testCase.expected !== 'accepted';
      const assertTimeout = isKnownBug ? { timeout: 2000 } : undefined;

      if (testCase.expected === 'required') {
        test.fail(true, 'Known site bug: whitespace-only Last Name is accepted and alert copy says "First Name is required"');
      } else if (testCase.expected === 'too-short') {
        test.fail(true, 'Known site bug: Last Name accepts a single character (no minimum length)');
      } else if (testCase.expected === 'too-long') {
        test.fail(true, 'Known site bug: Last Name has no max-length validation (> 50 chars accepted)');
      }

      await runSteps(registrationPage, testCase.steps);
      await registrationPage.blur('lastName');

      const messages = registrationPage.validationMessages('lastName');

      if (testCase.expected === 'required') {
        await expect(messages.filter({ hasText: REQUIRED })).toBeVisible(assertTimeout);
      } else if (testCase.expected === 'too-short') {
        await expect(messages.filter({ hasText: MIN_LENGTH })).toBeVisible(assertTimeout);
      } else if (testCase.expected === 'too-long') {
        await expect(messages.filter({ hasText: TOO_LONG })).toBeVisible(assertTimeout);
      } else {
        await expect(messages).toBeHidden();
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
