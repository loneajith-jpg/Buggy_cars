import { expect, test } from '../fixtures';
import { RegistrationStep, runSteps } from '../support/steps';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
};

// One row per scenario: the id, the scenario text, and the steps that drive the form.
const cases: RegistrationCase[] = [
  { id: 'REG_001', title: 'Verify error Message when Input is Empty', steps: [{ fill: 'login', with: '    ' }] },
  { id: 'REG_002', title: 'Blank Inputs of length 10', steps: [{ fill: 'login', with: '           ' }] },
  { id: 'REG_003', title: 'Blank Inputs of length greater than 25 (30)', steps: [{ fill: 'login', with: '                                   ' }] },
  { id: 'REG_004', title: 'Small Charcter with length less than 2', steps: [{ fill: 'login', with: 'd' }] },
  { id: 'REG_005', title: 'Small Character length > 10 and lesser than 20', steps: [{ fill: 'login', with: 'sdertuyifndkednges' }] },
  { id: 'REG_006', title: 'Small Character length Greater than 50', steps: [{ fill: 'login', with: 'jhguedggdejvivintntgvjbthgbtjbgjhbgjhtbgjhbgjthgbjthbhtbtjhgbthjgvtjhg' }] },
  { id: 'REG_007', title: 'Blank + Small Characters length > 10', steps: [{ fill: 'login', with: '     jhfurfurfurhfrfuhrf' }] },
  { id: 'REG_008', title: 'Small Character + Blank Spaces length greater than 50', steps: [{ fill: 'login', with: 'jkhfrihfiffuirfhuirhf     hfiuhriufhirufhurhfirhfu   uifhiurhfuirhfurhf' }] },
  { id: 'REG_009', title: 'Capital Characters at the length of 10', steps: [{ fill: 'login', with: 'ABCDEFGHIJK' }] },
  { id: 'REG_010', title: 'Capital Character with the Greater than 50', steps: [{ fill: 'login', with: 'JFIRHFUIHRIUFHRIUFIJRBIJIJDJDOIRJFIJRFIRIFHIRUHFIRHFIRIFRIFHRIHFIJRHFI' }] },
  { id: 'REG_011', title: 'Empty Spaces + Capital Characters less than 10', steps: [{ fill: 'login', with: '    FJFJRJE' }] },
  { id: 'REG_012', title: 'Small + Capital Character Greater than 20', steps: [{ fill: 'login', with: 'hiuhfuihhfihfuriJNRFCRJFIRJFIRJFJRFIJROIFJRIOFJ' }] },
  { id: 'REG_013', title: 'Small + Capital Character + Empty Spaces Length less than 50', steps: [{ fill: 'login', with: 'nfrnfirfriorjNINFIRJFROIFJROIFJROF         ijfirjfrjfiJFROIFJROJFORIJFJ      ' }] },
  { id: 'REG_014', title: 'Numbers less than 10', steps: [{ fill: 'login', with: '5363723489' }] },
  { id: 'REG_015', title: 'Number Greater than 50', steps: [{ fill: 'login', with: '5363723489638389879793839983987899874676829802827382762637' }] },
  { id: 'REG_016', title: 'Small Character + Numbers length greater than 20 and less than 50', steps: [{ fill: 'login', with: '578387839783jiurihfrhfhr832iufijrf' }] },
  { id: 'REG_017', title: 'Small Character + Numbers length Greater than 50', steps: [{ fill: 'login', with: 'jfirnfijfir873987978jfhvijvhnfih398ue983787398eehih99u398ubfgfy487r478ry4urh4uyr7y4r4rug48yr478yr' }] },
  { id: 'REG_018', title: 'Small + Capital Character + Numbers length less than 50', steps: [{ fill: 'login', with: 'jfiruihfurfhKJFNRIFRI8974934934890' }] },
  { id: 'REG_019', title: 'Small + Capital Character + Numbers + Empty spaces length 49', steps: [{ fill: 'login', with: 'jfiruihfurfhKJFNRIFRI8974934934890             JIRFNIRF      ejijeiujdie' }] },
  { id: 'REG_020', title: 'Accepts the Special Characters or Not', steps: [{ fill: 'login', with: '#$%^&' }] },
  { id: 'REG_021', title: 'Special Character length Greater than 20 and less than 50', steps: [{ fill: 'login', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$' }] },
  { id: 'REG_022', title: 'Special Character length greater than 50', steps: [{ fill: 'login', with: '#$%^&$^&&&^^$$#@$#!$$&*((^&&$^&^^$#$^&*(*&^#@#$%^&*(*&^#$^&*(*#@#$^&*##$^&' }] },
  { id: 'REG_023', title: 'Small + Special Character length =10', steps: [{ fill: 'login', with: 'ihir!@#$%^' }] },
  { id: 'REG_024', title: 'Small + Special Character length greater than 50', steps: [{ fill: 'login', with: 'jijrrjfjfjfrfoijoiijo@#$%^&*()(*&^$#@W#E$^&*&^$^&jvfuhvuhfh@#$%^&*(*&^$^&*' }] },
  { id: 'REG_025', title: 'Small + Capital + Special Character less than 50', steps: [{ fill: 'login', with: 'jijrrjfjfjfrfoIFIRHFUHFRH#$%^&*&#$^&*' }] },
  { id: 'REG_026', title: 'Small + Capital + Special Character Greater than 50', steps: [{ fill: 'login', with: 'jijrrjfjfjfrfoIFIRHFUHFRH#$%^&*&#$^&*hiuhriuhuifhKJFOIJRJ@#$%^&*(*^$^&*&^$' }] },
  { id: 'REG_027', title: 'Small + Capital + Special Character + Numbers less than 50', steps: [{ fill: 'login', with: 'jijrrjfjfHDBIEDHUIE@#$%^&234' }] },
  { id: 'REG_028', title: 'Small + Capital + Special Character + Numbers Greater than 50', steps: [{ fill: 'login', with: 'jijrrjfjfHDBIEDHUIE@#$%^&234kjfhriufhri@#$^&*JOIRFIRFNIRJFRFJOIJ@#$%^&*(IUJRFRFUJ' }] },
  { id: 'REG_029', title: 'Small + Capital + Special Character + Numbers + Empty spaces less than 50', steps: [{ fill: 'login', with: 'jijrrjfjfHDBIEDHUIE@#$%^&234kjfhriufhri@#           ' }] },
  { id: 'REG_030', title: 'Small + Capital + Special Character + Numbers + Empty spaces Greater than 50', steps: [{ fill: 'login', with: 'jijrrjfjfHDBIEDHUIE@#$%^&234kjfhriufhri@#  irfhurfhurhf  jfiorji@#$%^&*()         ' }] },
  { id: 'REG_031', title: 'Input accepts the Emojis', steps: [{ fill: 'login', with: '😮😮👍😁' }] },
  { id: 'REG_032', title: 'Emojis length less than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘🤷‍♂️🤷‍♂️🤣🏆🏆🤣😅😆😆😆😆😆😆😆' }] },
  { id: 'REG_033', title: 'Emojis length greater than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘🤷‍♂️🤷‍♂️🤣🏆🏆🤣😅😆🙌😂🏏🏏🏏🏏🏏🏏🏏🏏🏏🏏🏏😂😂😂🔥🔥🔥🔥🔥💔💔👍😉😉😉😆😆😆😆😆😆' }] },
  { id: 'REG_034', title: 'Emojis + small Character less than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘🤷‍♂️jefihehefhifrifoi' }] },
  { id: 'REG_035', title: 'Emojis + Capital Character less than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍AJNJFNNRFIRJFINRFN' }] },
  { id: 'REG_036', title: 'Emojis + Capital + Small Character less than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘🤷‍♂️jefihehefhifrifoiKRNFOIRFJIORFJRFRFRFOJIRJFIORJFI' }] },
  { id: 'REG_037', title: 'Emojis + Capital Character greater than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘😅😒🏆😒🏆😒🏆🤣🏆😒🚗🚗🚗😒👌🔥🔥🔥🔥🔥🔥🔥🤷‍♂️jefihehefhifrifoiKRNFOIRFJIORFJRFRFRFOJIRJFIORJFI' }] },
  { id: 'REG_038', title: 'Emojis + Capital + Small Character greater than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘😅😒🏆😒🏆😒🏆🤣🏆😒🚗🚗🚗😒👌🔥🔥🔥🔥nfjrfirjforjifjroi🔥🔥🔥🤷‍♂️jefihehefhifrifoiKRNFOIRFJIORFJRFRFRFOJIRJFIORJFI' }] },
  { id: 'REG_039', title: 'Emojis + Capital + Small Character + Numbers greater than 50', steps: [{ fill: 'login', with: '😮😮👍😁😍😍😘😅😒🏆😒🏆😒🏆🤣🏆😒🚗🚗🚗😒👌🔥🔥🔥🔥nfjrfirjforjifjroi234484848484foiKRNFOIRFJIORFJRFRFRFOJIRJFIORJFI' }] },
  { id: 'REG_040', title: 'Emojis + Capital + Small Character + Numbers less than 50', steps: [{ fill: 'login', with: '😮😮👍nfjrfi23484foiKRNFFOJIRJFIORJFI' }] },
];

test.describe('Buggy cars - Registration: Login field', () => {
  test('REG_000 - Check Title is Present Or not', async ({ registrationPage }) => {
    await registrationPage.openFromHome();
    await expect(registrationPage.page).toHaveTitle('Buggy Cars Rating');
    await registrationPage.screenshot('REG_000');
  });

  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      await runSteps(registrationPage, testCase.steps);
      await registrationPage.screenshot(testCase.id);
    });
  }
});
