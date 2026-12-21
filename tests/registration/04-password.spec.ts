import { expect, test } from '../fixtures';
import { RegistrationStep, runSteps } from '../support/steps';

type RegistrationCase = {
  id: string;
  title: string;
  steps: RegistrationStep[];
};

// One row per scenario: the id, the scenario text, and the steps that drive the form.
const cases: RegistrationCase[] = [
  { id: 'REG_P_001', title: 'Verify error Message when Input is empty', steps: [{ fill: 'password', with: '   ' }] },
  { id: 'REG_P_002', title: 'Input is Empty at the length of 10', steps: [{ fill: 'password', with: '          ' }] },
  { id: 'REG_P_003', title: 'Input is Empty greater than 20', steps: [{ fill: 'password', with: '                               ' }] },
  { id: 'REG_P_004', title: 'Input by blank spaces + small Character length of 10', steps: [{ fill: 'password', with: '     jetsw' }] },
  { id: 'REG_P_005', title: 'Input by blank spaces + small Character of length Greater than 10', steps: [{ fill: 'password', with: 'jetyuikjhfihfirhfoirofhoifopsw' }] },
  { id: 'REG_P_006', title: 'Small Characters length less than 5', steps: [{ fill: 'password', with: 'jetyuikjhf' }] },
  { id: 'REG_P_007', title: 'Small Characters length greater than 20', steps: [{ fill: 'password', with: 'jetyuikjhjirhrhfuhrfifhidiejiehiuuudeduhf' }] },
  { id: 'REG_P_008', title: 'Capital Characters length lesser than 10', steps: [{ fill: 'password', with: 'ASDFQWER' }] },
  { id: 'REG_P_009', title: 'Capital Characters length greater than 10', steps: [{ fill: 'password', with: 'ASDFQWFORIJIRJORJIRJROIJROIIER' }] },
  { id: 'REG_P_010', title: 'Capital + Small Characters at the length of 8', steps: [{ fill: 'password', with: 'agsJDJEUEN' }] },
  { id: 'REG_P_011', title: 'Capital + Small Characters at the length of 20', steps: [{ fill: 'password', with: 'agjhiehesJDJEUKJEBDEDHIEHDIOEHEN' }] },
  { id: 'REG_P_012', title: 'Capital + Small Character + Blank Spaces at the length less than 10', steps: [{ fill: 'password', with: 'ASsddAd  ' }] },
  { id: 'REG_P_013', title: 'Capital + Small Character + Blank Spaces at the length greater than 10', steps: [{ fill: 'password', with: 'ASsddAdashAQSWS         ' }] },
  { id: 'REG_P_014', title: 'Special Character length of 10', steps: [{ fill: 'password', with: '!@#$$%^&*()' }] },
  { id: 'REG_P_015', title: 'Special Character length greater than of 10', steps: [{ fill: 'password', with: '!@#$$%^&#$%^&*(#$%^&*(#$%^&**()' }] },
  { id: 'REG_P_016', title: 'Small + Special Character length less than 10', steps: [{ fill: 'password', with: 'ghhdd@#$%^' }] },
  { id: 'REG_P_017', title: 'Small + Special Character length greater than 10', steps: [{ fill: 'password', with: 'ghhdd@#$%@#$%^#$%^&*hbfrhffjo@#$%^&*^' }] },
  { id: 'REG_P_018', title: 'Capital + Special Character length lesser than 10', steps: [{ fill: 'password', with: 'JRIJFR@#$%' }] },
  { id: 'REG_P_019', title: 'Capital + Special Character length greater than 10', steps: [{ fill: 'password', with: 'JIUFHHFRHIJ@#$%^&*KFMRKFFNFNJN@#$%^&*(' }] },
  { id: 'REG_P_020', title: 'Numbers + Special Character length lesser than 10', steps: [{ fill: 'password', with: '6262#$%^' }] },
  { id: 'REG_P_021', title: 'Numbers + Special Character length greater than 10', steps: [{ fill: 'password', with: '6262#$%^87627287@#$%^&*($%^&*($%^87633687' }] },
  { id: 'REG_P_022', title: 'Small + Capital + Special Characters + Numbers less than 10', steps: [{ fill: 'password', with: 'jnfDHEU!@1' }] },
  { id: 'REG_P_023', title: 'Small + Capital + Special Characters + Numbers greater than 10', steps: [{ fill: 'password', with: 'jnfDHEU!@1fbrfiurJNRNUR!@#$%^&*787282' }] },
  { id: 'REG_P_024', title: 'Emojis of length 10', steps: [{ fill: 'password', with: '🏆⚡🏆🏆🏆' }] },
  { id: 'REG_P_025', title: 'Emojis of length greater than 10', steps: [{ fill: 'password', with: '🏆⚡🏆🏆🏆🙌😮🔥🔥🔥🔥' }] },
  { id: 'REG_P_026', title: 'Small + Capital + Special Character + Number + Blank spaces less than 10', steps: [{ fill: 'password', with: 'asW@#3  ' }] },
  { id: 'REG_P_027', title: 'Small + Capital + Special Character + Number + Blank spaces greater than 10', steps: [{ fill: 'password', with: 'asW@#3jededUDUEHIDH!@#$%^&9393983' }] },
  { id: 'REG_P_028', title: 'Small Character + Emoji of length 10', steps: [{ fill: 'password', with: 'asffg🖐🖐🖐😉' }] },
  { id: 'REG_P_029', title: 'Small Character + Emoji of length greater than 10', steps: [{ fill: 'password', with: 'asffdeffrfrfuhidhiejdeoijg🖐🖐🖐😉' }] },
  { id: 'REG_P_030', title: 'Capital Character + Emoji of length lesser than 10', steps: [{ fill: 'password', with: 'ASD🖐🖐😉' }] },
  { id: 'REG_P_031', title: 'Capital Character + Emoji of length greater than 10', steps: [{ fill: 'password', with: 'ASDJIHFHRFIOF🏆🏆🏆🙌🖐🖐😉' }] },
  { id: 'REG_P_032', title: 'Numbers + Emoji of length lesser than 10', steps: [{ fill: 'password', with: '6387🏆😉' }] },
  { id: 'REG_P_033', title: 'Numbers + Emoji of length greater than 10', steps: [{ fill: 'password', with: '6387343443e🏆😉😂😂😂😂😂😂' }] },
  { id: 'REG_P_034', title: 'Numbers + Emoji of length greater than 10', steps: [{ fill: 'password', with: '🏆😉!@#$' }] },
  { id: 'REG_P_035', title: 'Numbers + Emoji of length greater than 10', steps: [{ fill: 'password', with: '🏆😉⚡⚡⚡⚡😮!@#$@#$%^&*(' }] },
  { id: 'REG_P_036', title: 'Blank spaces + Emoji of length lesser than 10', steps: [{ fill: 'password', with: '   🔥🔥🔥🔥' }] },
  { id: 'REG_P_037', title: 'Blank spaces + Emoji of length greater than 10', steps: [{ fill: 'password', with: '   🔥🔥🔥🔥🙌🙌🙌🙌😂🙌' }] },
  { id: 'REG_P_038', title: 'Small + Capital + Special + Numbers + Emoji at length less than 10', steps: [{ fill: 'password', with: ' aA#3🖐🏆😉⚡' }] },
  { id: 'REG_P_039', title: 'Small + Capital + Special + Numbers + Emoji at length greater than 10', steps: [{ fill: 'password', with: ' aA#3222@#$@🖐🏆😉⚡🔥🔥🔥😮🔥' }] },
];

test.describe('Buggy cars - Registration: Password', () => {

  for (const testCase of cases) {
    test(`${testCase.id} - ${testCase.title}`, async ({ registrationPage }) => {
      await runSteps(registrationPage, testCase.steps);
      await registrationPage.screenshot(testCase.id);
    });
  }
});
