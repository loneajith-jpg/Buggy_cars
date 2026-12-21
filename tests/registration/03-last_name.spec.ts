import { expect, test } from '../fixtures';
import { RegistrationStep, runSteps } from '../support/steps';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
};

// One row per scenario: the id, the scenario text, and the steps that drive the form.
const cases: RegistrationCase[] = [
  { id: 'REG_LN_001', title: 'Verify error Message when Input is empty', steps: [{ fill: 'lastName', with: '   ' }] },
  { id: 'REG_LN_002', title: 'Verify error Message when Input is Empty and length is 10', steps: [{ fill: 'lastName', with: '   ' }] },
  { id: 'REG_LN_003', title: 'Verify error Message when Input is empty and length is 10', steps: [{ fill: 'lastName', with: '          ' }] },
  { id: 'REG_LN_004', title: 'Small Character less than 2', steps: [{ fill: 'lastName', with: 'g' }] },
  { id: 'REG_LN_005', title: 'Small Character length greater than 10 less than 20', steps: [{ fill: 'lastName', with: 'gjbhfihfrertt' }] },
  { id: 'REG_LN_006', title: 'Small Character length greater than 50', steps: [{ fill: 'lastName', with: 'gjbhfihfrerttjhfiohirhfrkfjorfrjoifjorijfhfrjefiugegiudiudheihduheiuheiufu' }] },
  { id: 'REG_LN_007', title: 'Blank spaces + Small Character greater than 10', steps: [{ fill: 'lastName', with: 'gjbhfihfrer                 thtrg' }] },
  { id: 'REG_LN_008', title: 'Blank spaces + Small Character greater than 50', steps: [{ fill: 'lastName', with: 'gjbhfihfrerttjhfiohirhfrkfjo                ffggttgggggggggggggggggg' }] },
  { id: 'REG_LN_009', title: 'Capital Character with Length 10', steps: [{ fill: 'lastName', with: 'KJBFBRFHFK' }] },
  { id: 'REG_LN_010', title: 'Capital Character greater than 50', steps: [{ fill: 'lastName', with: 'IURFRFIURHUHBSJHBAJKSHQOIHSPOSJKDJENDKJEHEOIEDJKFNRKUFHRFIOHFKJRNFJRBFIUFHGIRFHKJRHFIRFHIRU' }] },
  { id: 'REG_LN_011', title: 'Capital Character + Empty Spaces length greater than 10', steps: [{ fill: 'lastName', with: 'IURFRFIURHUHBSJHBAJKSH          ' }] },
  { id: 'REG_LN_012', title: 'Small + Capital Character', steps: [{ fill: 'lastName', with: 'ihfiuhfrhfEHBDIHDEHDEIHHUIF' }] },
  { id: 'REG_LN_013', title: 'Small + Capital Character + Empty Spaces length less than 50', steps: [{ fill: 'lastName', with: 'ihfiuhfrhfEHBDIHDEHDEIHHUIF           ' }] },
  { id: 'REG_LN_014', title: 'Numbers length 10', steps: [{ fill: 'lastName', with: '7798738377' }] },
  { id: 'REG_LN_015', title: 'Numbers Greater than 50', steps: [{ fill: 'lastName', with: '7798738377379379039303983876687687793709382080928278627687298279879873837836784768787' }] },
  { id: 'REG_LN_016', title: 'Small Character + Numbers greater than 20 and less than 50', steps: [{ fill: 'lastName', with: 'jnfijtitnijnt39389889fnjfn9u29u9u' }] },
  { id: 'REG_LN_017', title: 'Small Character + Numbers greater than 50', steps: [{ fill: 'lastName', with: 'jnfijtitnijnt39389889fnjfn9u29u9uhjfirhfjrhfoirjf94ur94ioekfjoiru9irorijt09h' }] },
  { id: 'REG_LN_018', title: 'Small Character + Capital Characters + Numbers less than 50', steps: [{ fill: 'lastName', with: 'jnfijtitKJHRHFI983993983729988JHIH' }] },
  { id: 'REG_LN_019', title: 'Small Character + Capital Characters + Empty Spaces + Numbers Length 49', steps: [{ fill: 'lastName', with: 'jnfijtitKJHRHFI983993983729988JHIH      frfrfJFHRIFRI83739783798' }] },
  { id: 'REG_LN_020', title: 'Accepts Special Characters or Not', steps: [{ fill: 'lastName', with: '@#$%^&*(' }] },
  { id: 'REG_LN_021', title: 'Accepts Special Characters length greater than 20 and less than 50', steps: [{ fill: 'lastName', with: '@#$%^&*(@&^@*^@@&@&@&@(*(*&(*&*#^YGUGIUY*' }] },
  { id: 'REG_LN_022', title: 'Special Character length greater than 50', steps: [{ fill: 'lastName', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }] },
  { id: 'REG_LN_023', title: 'Small + Special Character length = 10', steps: [{ fill: 'lastName', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }] },
  { id: 'REG_LN_024', title: 'Small + Special Character length greater than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirfrif@#$%^&#$%^&*jkfnjiniuhfhiuhivlmfokjijr@#$%^&$%^&*(*&%^&*(' }] },
  { id: 'REG_LN_025', title: 'Small + Capital + Special Character less than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(#$%^' }] },
  { id: 'REG_LN_026', title: 'Small + Capital + Special Character greater than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(#$%^ffjfrfiorjoiJDNOIFRFHIO!@#$%^&*((*@#$%^&*#@$%^&*' }] },
  { id: 'REG_LN_027', title: 'Small + Capital + Special Characters + Numbers less than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435' }] },
  { id: 'REG_LN_028', title: 'Small + Capital + Special Characters + Numbers greater than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii' }] },
  { id: 'REG_LN_029', title: 'Small + Capital + Special Characters + Numbers less than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii' }] },
  { id: 'REG_LN_030', title: 'Small + Capital + Special Characters + Numbers + Empty spaces greater than 50', steps: [{ fill: 'lastName', with: 'hihhhfrhrfirJNRIF@#$%^&*(3433435joifjrhfiorji@#$%^&*ufhirfhihfii              ' }] },
  { id: 'REG_LN_031', title: 'Checking with Emojis', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎' }] },
  { id: 'REG_LN_032', title: 'Emoji length less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎😮😁😮😁😮😁😮😮' }] },
  { id: 'REG_LN_033', title: 'Emoji length Greater than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌🤷‍♀️😎😎😎😮😁😮😁😮😁😮😮🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐🖐' }] },
  { id: 'REG_LN_034', title: 'Emoji + Small Character less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌jbihrfoirfjofoirjforjo' }] },
  { id: 'REG_LN_035', title: 'Emoji + Capital Character less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌JHIHIFRJRO' }] },
  { id: 'REG_LN_036', title: 'Emoji + Capital + Small Character less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌JHIHIFRJROuifhriuhfu' }] },
  { id: 'REG_LN_037', title: 'Emoji + Capital Character greater than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFOFJRJ😎😎😎😎😎😎😎😎😎😎😎😎😎😎' }] },
  { id: 'REG_LN_038', title: 'Emoji + Capital + Small Character greater than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFJFRNkmkrfjrofro😎' }] },
  { id: 'REG_LN_039', title: 'Emoji + Capital + Small Character + Numbers greater than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌KFNROFRFIRJFJFRNkmkrfjrofro😎9404800984038483040' }] },
  { id: 'REG_LN_040', title: 'Emoji + Capital + Small Character + Numbers less than 50', steps: [{ fill: 'lastName', with: '😎✌😎✌🤷‍♀️😎✌KRNkmkrfjrro😎94040' }] },
];

test.describe('Buggy cars - Registration: Last name', () => {

  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      await runSteps(registrationPage, testCase.steps);
      await registrationPage.screenshot(testCase.id);
    });
  }
});
