import { RegistrationButton, RegistrationField, RegistrationPage } from '../pages/RegistrationPage';

export type RegistrationStep =
  | { fill: RegistrationField; with: string }
  | { click: RegistrationButton };

export async function runSteps(registration: RegistrationPage, steps: RegistrationStep[]) {
  for (const step of steps) {
    if ('fill' in step) await registration.fill(step.fill, step.with);
    else await registration.click(step.click);
  }
}
