import { expect, test } from '../fixtures';
import { RegistrationStep, runSteps } from '../support/steps';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
};

// One row per scenario: the id, the scenario text, and the steps that drive the form.
const cases: RegistrationCase[] = [
  { id: 'REG_FN_001', title: 'Verify error Message when Input is empty', steps: [{ fill: 'firstName', with: '   ' }] },
  { id: 'REG_FN_002', title: 'Verify error Message when Input is empty and length is 10', steps: [{ fill: 'firstName', with: '          ' }] },
  { id: 'REG_FN_003', title: 'Verify error Message when Input is empty and length is greater than 25 (30)', steps: [{ fill: 'firstName', with: '                              ' }] },
  { id: 'REG_FN_004', title: 'Small Character less than 2', steps: [{ fill: 'firstName', with: 'g' }] },
  { id: 'REG_FN_005', title: 'Small Character length greater than 10 less than 20', steps: [{ fill: 'firstName', with: 'gjbhfihfrertt' }] },
  { id: 'REG_FN_006', title: 'Small Character length greater than 50', steps: [{ fill: 'firstName', with: 'gjbhfihfrerttjhfiohirhfrkfjorfrjoifjorijfhfrjefiugegiudiudheihduheiuheiufu' }] },
  { id: 'REG_FN_007', title: 'Blank spaces + Small Character greater than 10', steps: [{ fill: 'firstName', with: 'gjbhfihfrer                 thtrg' }] },
  { id: 'REG_FN_008', title: 'Blank spaces + Small Character greater than 50', steps: [{ fill: 'firstName', with: 'gjbhfihfrerttjhfiohirhfrkfjo                ffggttgggggggggggggggggg' }] },
  { id: 'REG_FN_009', title: 'Capital Character with Length 10', steps: [{ fill: 'firstName', with: 'KJBFBRFHFK' }] },
  { id: 'REG_FN_010', title: 'Capital Character greater than 50', steps: [{ fill: 'firstName', with: 'IURFRFIURHUHBSJHBAJKSHQOIHSPOSJKDJENDKJEHEOIEDJKFNRKUFHRFIOHFKJRNFJRBFIUFHGIRFHKJRHFIRFHIRU' }] },
  { id: 'REG_FN_011', title: 'Capital Character + Empty Spaces length greater than 10', steps: [{ fill: 'firstName', with: 'IURFRFIURHUHBSJHBAJKSH          ' }] },
  { id: 'REG_FN_012', title: 'Small + Capital Character', steps: [{ fill: 'firstName', with: 'ihfiuhfrhfEHBDIHDEHDEIHHUIF' }] },
  { id: 'REG_FN_013', title: 'Small + Capital Character + Empty Spaces length less than 50', steps: [{ fill: 'firstName', with: 'ihfiuhfrhfEHBDIHDEHDEIHHUIF           ' }] },
  { id: 'REG_FN_014', title: 'Numbers length 10', steps: [{ fill: 'firstName', with: '7798738377' }] },
  { id: 'REG_FN_015', title: 'Numbers Greater than 50', steps: [{ fill: 'firstName', with: '7798738377379379039303983876687687793709382080928278627687298279879873837836784768787' }] },
  { id: 'REG_FN_016', title: 'Small Character + Numbers greater than 20 and less than 50', steps: [{ fill: 'firstName', with: 'jnfijtitnijnt39389889fnjfn9u29u9u' }] },
  { id: 'REG_FN_017', title: 'Small Character + Numbers greater than 50', steps: [{ fill: 'firstName', with: 'jnfijtitnijnt39389889fnjfn9u29u9uhjfirhfjrhfoirjf94ur94ioekfjoiru9irorijt09h' }] },
  { id: 'REG_FN_018', title: 'Small Character + Capital Characters + Numbers less than 50', steps: [{ fill: 'firstName', with: 'jnfijtitKJHRHFI983993983729988JHIH' }] },
  { id: 'REG_FN_019', title: 'Small Character + Capital Characters + Empty Spaces + Numbers Length 49', steps: [{ fill: 'firstName', with: 'jnfijtitKJHRHFI983993983729988JHIH      frfrfJFHRIFRI83739783798' }] },
  { id: 'REG_FN_020', title: 'Accepts Special Characters or Not', steps: [{ fill: 'firstName', with: '@#$%^&*(' }] },
  { id: 'REG_FN_021', title: 'Accepts Special Characters length greater than 20 and less than 50', steps: [{ fill: 'firstName', with: '@#$%^&*(@&^@*^@@&@&@&@(*(*&(*&*#^YGUGIUY*' }] },
  { id: 'REG_FN_022', title: 'Special Character length greater than 50', steps: [{ fill: 'firstName', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }] },
  { id: 'REG_FN_023', title: 'Small + Special Character length = 10', steps: [{ fill: 'firstName', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }] },
  { id: 'REG_FN_024', title: 'Small + Special Character length greater than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirfrif@#$%^&#$%^&*jkfnjiniuhfhiuhivlmfokjijr@#$%^&$%^&*(*&%^&*(' }] },
  { id: 'REG_FN_025', title: 'Small + Capital + Special Character less than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(#$%^' }] },
  { id: 'REG_FN_026', title: 'Small + Capital + Special Character greater than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(#$%^ffjfrfiorjoiJDNOIFRFHIO!@#$%^&*((*@#$%^&*#@$%^&*' }] },
  { id: 'REG_FN_027', title: 'Small + Capital + Special Characters + Numbers less than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435' }] },
  { id: 'REG_FN_028', title: 'Small + Capital + Special Characters + Numbers greater than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii' }] },
  { id: 'REG_FN_029', title: 'Small + Capital + Special Characters + Numbers + Empty spaces less than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435           ' }] },
  { id: 'REG_FN_030', title: 'Small + Capital + Special Characters + Numbers + Empty spaces greater than 50', steps: [{ fill: 'firstName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii              ' }] },
  { id: 'REG_FN_031', title: 'Checking with Emojis', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎' }] },
  { id: 'REG_FN_032', title: 'Emoji length less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎😮😁😮😁😮😁😮😮' }] },
  { id: 'REG_FN_033', title: 'Emoji length Greater than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎😮😁😮😁😮😁😮😮🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐' }] },
  { id: 'REG_FN_034', title: 'Emoji + Small Character less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌jbihrfoirfjofoirjforjo' }] },
  { id: 'REG_FN_035', title: 'Emoji + Capital Character less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌JHIHIFRJRO' }] },
  { id: 'REG_FN_036', title: 'Emoji + Capital + Small Character less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌JHIHIFRJROuifhriuhfu' }] },
  { id: 'REG_FN_037', title: 'Emoji + Capital Character greater than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFOFJRJ😎😎😎😎😎😎😎😎😎😎😎😎😎😎' }] },
  { id: 'REG_FN_038', title: 'Emoji + Capital + Small Character greater than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFJFRNkmkrfjrofro😎' }] },
  { id: 'REG_FN_039', title: 'Emoji + Capital + Small Character + Numbers greater than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFJFRNkmkrfjrofro😎9404800984038483040' }] },
  { id: 'REG_FN_040', title: 'Emoji + Capital + Small Character + Numbers less than 50', steps: [{ fill: 'firstName', with: '😎✌😎✌🤷‍♀️😎✌KRNkmkrfjrro😎94040' }] },
];

test.describe('Buggy cars - Registration: First name', () => {

  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      await runSteps(registrationPage, testCase.steps);
      await registrationPage.screenshot(testCase.id);
    });
  }
});
