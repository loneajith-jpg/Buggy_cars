import { expect, test } from '../fixtures';
import { RegistrationField } from '../pages/RegistrationPage';
import { RegistrationStep, runSteps } from '../support/steps';

// Messages the site really shows for the Login field.
const TOO_LONG = 'Login cannot be more than 50 characters long';
const REQUIRED = 'Login is required';
// Test plan REG_004 quotes "Input should be 50 character long"; its own scenario says
// "length less than 2", so the plan's number is inconsistent. Match the intent: a minimum length warning.
const MIN_LENGTH = /Input should be \d+ character long/i;

type Expected = 'accepted' | 'too-long' | 'required' | 'too-short';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
  expected: Expected;
};

// Values for the fields that are not under test, so the Register button state reflects
// the Login field alone. Throwaway form data for validation only - never submitted.
const VALID_REMAINDER: Record<Exclude<RegistrationField, 'login'>, string> = {
  firstName: 'Probe',
  lastName: 'Tester',
  password: 'Passw0rd!',
  confirmPassword: 'Passw0rd!',
};

// One row per scenario: the input, and the outcome the site must produce for it.
const cases: RegistrationCase[] = [
  { id: 'REG_001', title: 'Verify error Message when Input is Empty', steps: [{ fill: 'login', with: '    ' }], expected: 'required' },
  { id: 'REG_002', title: 'Blank Inputs of length 11', steps: [{ fill: 'login', with: '           ' }], expected: 'required' },
  { id: 'REG_003', title: 'Blank Inputs of length greater than 25 (35)', steps: [{ fill: 'login', with: '                                   ' }], expected: 'required' },
  { id: 'REG_004', title: 'Small Charcter with length less than 2', steps: [{ fill: 'login', with: 'd' }], expected: 'too-short' },
  { id: 'REG_005', title: 'Small Character length > 10 and lesser than 20', steps: [{ fill: 'login', with: 'sdertuyifndkednges' }], expected: 'accepted' },
  { id: 'REG_006', title: 'Small Character length Greater than 50', steps: [{ fill: 'login', with: 'jhguedggdejvivintntgvjbthgbtjbgjhbgjhtbgjhbgjthgbjthbhtbtjhgbthjgvtjhg' }], expected: 'too-long' },
  { id: 'REG_007', title: 'Blank + Small Characters length > 10', steps: [{ fill: 'login', with: '     jhfurfurfurhfrfuhrf' }], expected: 'accepted' },
  { id: 'REG_008', title: 'Small Character + Blank Spaces length greater than 50', steps: [{ fill: 'login', with: 'jkhfrihfiffuirfhuirhf     hfiuhriufhirufhurhfirhfu   uifhiurhfuirhfurhf' }], expected: 'too-long' },
  { id: 'REG_009', title: 'Capital Characters at the length of 11', steps: [{ fill: 'login', with: 'ABCDEFGHIJK' }], expected: 'accepted' },
  { id: 'REG_010', title: 'Capital Character with the Greater than 50', steps: [{ fill: 'login', with: 'JFIRHFUIHRIUFHRIUFIJRBIJIJDJDOIRJFIJRFIRIFHIRUHFIRHFIRIFRIFHRIHFIJRHFI' }], expected: 'too-long' },
  { id: 'REG_011', title: 'Empty Spaces + Capital Characters length 11', steps: [{ fill: 'login', with: '    FJFJRJE' }], expected: 'accepted' },
  { id: 'REG_012', title: 'Small + Capital Character Greater than 20', steps: [{ fill: 'login', with: 'hiuhfuihhfihfuriJNRFCRJFIRJFIRJFJRFIJROIFJRIOFJ' }], expected: 'accepted' },
  { id: 'REG_013', title: 'Small + Capital Character + Empty Spaces Length greater than 50', steps: [{ fill: 'login', with: 'nfrnfirfriorjNINFIRJFROIFJROIFJROF         ijfirjfrjfiJFROIFJROJFORIJFJ      ' }], expected: 'too-long' },
  { id: 'REG_014', title: 'Numbers less than 10', steps: [{ fill: 'login', with: '5363723489' }], expected: 'accepted' },
  { id: 'REG_015', title: 'Number Greater than 50', steps: [{ fill: 'login', with: '5363723489638389879793839983987899874676829802827382762637' }], expected: 'too-long' },
  { id: 'REG_016', title: 'Small Character + Numbers length greater than 20 and less than 50', steps: [{ fill: 'login', with: '578387839783jiurihfrhfhr832iufijrf' }], expected: 'accepted' },
  { id: 'REG_017', title: 'Small Character + Numbers length Greater than 50', steps: [{ fill: 'login', with: 'jfirnfijfir873987978jfhvijvhnfih398ue983787398eehih99u398ubfgfy487r478ry4urh4uyr7y4r4rug48yr478yr' }], expected: 'too-long' },
  { id: 'REG_018', title: 'Small + Capital Character + Numbers length less than 50', steps: [{ fill: 'login', with: 'jfiruihfurfhKJFNRIFRI8974934934890' }], expected: 'accepted' },
  { id: 'REG_019', title: 'Small + Capital Character + Numbers + Empty spaces length 72', steps: [{ fill: 'login', with: 'jfiruihfurfhKJFNRIFRI8974934934890             JIRFNIRF      ejijeiujdie' }], expected: 'too-long' },
  { id: 'REG_020', title: 'Accepts the Special Characters or Not', steps: [{ fill: 'login', with: '#$%^&' }], expected: 'accepted' },
  { id: 'REG_021', title: 'Special Character length Greater than 20 and less than 50', steps: [{ fill: 'login', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$' }], expected: 'accepted' },
  { id: 'REG_022', title: 'Special Character length greater than 50', steps: [{ fill: 'login', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }], expected: 'too-long' },
  { id: 'REG_023', title: 'Small + Special Character length =10', steps: [{ fill: 'login', with: 'ihir!@#$%^' }], expected: 'accepted' },
  { id: 'REG_024', title: 'Small + Special Character length greater than 50', steps: [{ fill: 'login', with: 'jijrrjfjfjfrfoijoiijo@#$%^&*()(*&^$#@W#E$^&*&^$^&jvfuhvuhfh@#$%^&*(*&^$^&*' }], expected: 'too-long' },
  { id: 'REG_025', title: 'Small + Capital + Special Character less than 50', steps: [{ fill: 'login', with: 'jijrrjfjfjfrfoIFIRHFUHFRH#$%^&*&#$^&*' }], expected: 'accepted' },
  { id: 'REG_026', title: 'Small + Capital + Special Character Greater than 50', steps: [{ fill: 'login', with: 'jijrrjfjfjfrfoIFIRHFUHFRH#$%^&*&#$^&*hiuhriuhuifhKJFOIJRJ@#$%^&*(*^$^&*&^$' }], expected: 'too-long' },
  { id: 'REG_027', title: 'Small + Capital + Special Character + Numbers less than 50', steps: [{ fill: 'login', with: 'jijrrjfjfHDBIEDHUIE@#$%^&234' }], expected: 'accepted' },
  { id: 'REG_028', title: 'Small + Capital + Special Character + Numbers Greater than 50', steps: [{ fill: 'login', with: 'jijrrjfjfHDBIEDHUIE@#$%^&234kjfhriufhri@#$^&*JOIRFIRFNIRJFRFJOIJ@#$%^&*(IUJRFRFUJ' }], expected: 'too-long' },
  { id: 'REG_029', title: 'Small + Capital + Special Character + Numbers + Empty spaces greater than 50', steps: [{ fill: 'login', with: 'jijrrjfjfHDBIEDHUIE@#$%^&234kjfhriufhri@#           ' }], expected: 'too-long' },
  { id: 'REG_030', title: 'Small + Capital + Special Character + Numbers + Empty spaces Greater than 50', steps: [{ fill: 'login', with: 'jijrrjfjfHDBIEDHUIE@#$%^&234kjfhriufhri@#  irfhurfhurhf  jfiorji@#$%^&*()         ' }], expected: 'too-long' },
  { id: 'REG_031', title: 'Input accepts the Emojis', steps: [{ fill: 'login', with: '😮😮👍😁' }], expected: 'accepted' },
  { id: 'REG_032', title: 'Emojis length less than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘🤷‍♂️🤷‍♂️🤣🏆🏆🤣😅😆😆😆😆😆😆😆' }], expected: 'accepted' },
  { id: 'REG_033', title: 'Emojis length greater than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘🤷‍♂️🤷‍♂️🤣🏆🏆🤣😅😆🙌😂🏏🏏🏏🏏🏏🏏🏏🏏🏏🏏🏏😂😂😂🔥🔥🔥🔥🔥💔💔👍😉😉😉😆😆😆😆😆😆' }], expected: 'too-long' },
  { id: 'REG_034', title: 'Emojis + small Character less than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘🤷‍♂️jefihehefhifrifoi' }], expected: 'accepted' },
  { id: 'REG_035', title: 'Emojis + Capital Character less than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍AJNJFNNRFIRJFINRFN' }], expected: 'accepted' },
  { id: 'REG_036', title: 'Emojis + Capital + Small Character greater than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘🤷‍♂️jefihehefhifrifoiKRNFOIRFJIORFJRFRFRFOJIRJFIORJFI' }], expected: 'too-long' },
  { id: 'REG_037', title: 'Emojis + Capital Character greater than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘😅😒🏆😒🏆😒🏆🤣🏆😒🚗🚗🚗😒👌🔥🔥🔥🔥🔥🔥🔥🤷‍♂️jefihehefhifrifoiKRNFOIRFJIORFJRFRFRFOJIRJFIORJFI' }], expected: 'too-long' },
  { id: 'REG_038', title: 'Emojis + Capital + Small Character greater than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘😅😒🏆😒🏆😒🏆🤣🏆😒🚗🚗🚗😒👌🔥🔥🔥🔥nfjrfirjforjifjroi🔥🔥🔥🤷‍♂️jefihehefhifrifoiKRNFOIRFJIORFJRFRFRFOJIRJFIORJFI' }], expected: 'too-long' },
  { id: 'REG_039', title: 'Emojis + Capital + Small Character + Numbers greater than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘😅😒🏆😒🏆😒🏆🤣🏆😒🚗🚗🚗😒👌🔥🔥🔥🔥nfjrfirjforjifjroi234484848484foiKRNFOIRFJIORFJRFRFRFOJIRJFIORJFI' }], expected: 'too-long' },
  { id: 'REG_040', title: 'Emojis + Capital + Small Character + Numbers less than 50', steps: [{ fill: 'login', with: '😮😮👍nfjrfi23484foiKRNFFOJIRJFIORJFI' }], expected: 'accepted' },
];

test.describe('Buggy cars - Registration: Login field', () => {
  test('REG_000 - Check Title is Present Or not', async ({ registrationPage }) => {
    await registrationPage.openFromHome();
    await expect(registrationPage.page).toHaveTitle('Buggy Cars Rating');
    await registrationPage.screenshot('REG_000');
  });

  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      const isKnownBug = testCase.expected === 'required' || testCase.expected === 'too-short';
      const assertTimeout = isKnownBug ? { timeout: 2000 } : undefined;

      if (testCase.expected === 'required') {
        // BUG-007: whitespace-only login accepted
        test.fail(true, 'BUG-007: whitespace-only login accepted');
      }
      if (testCase.expected === 'too-short') {
        // BUG-008: no minimum length
        test.fail(true, 'BUG-008: no minimum length');
      }

      await runSteps(registrationPage, testCase.steps);
      await registrationPage.blur('login');

      const messages = registrationPage.validationMessages('login');
      const tooLong = messages.filter({ hasText: TOO_LONG });
      const required = messages.filter({ hasText: REQUIRED });

      if (testCase.expected === 'too-long') {
        await expect(tooLong).toBeVisible();
      } else if (testCase.expected === 'required') {
        await expect(required).toBeVisible(assertTimeout);
      } else if (testCase.expected === 'too-short') {
        await expect(messages.filter({ hasText: MIN_LENGTH })).toBeVisible(assertTimeout);
      } else {
        await expect(tooLong).toBeHidden();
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
