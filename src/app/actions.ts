
'use server';

import { getCaptchaChallenge, solveCaptchaChallenge } from '@/ai/flows/captcha-challenge';
import { runGateActivationDiagnostics } from '@/ai/flows/gate-activation-diagnostics';
import { checkGimbalRotationSafety } from '@/ai/flows/gimbal-rotation-safety';
import { compensateWormholeInterference } from '@/ai/flows/wormhole-interference-compensation';
import { validateDestinationCode } from '@/ai/flows/validate-destination-code';

export async function fetchCaptcha() {
  // We only need question and challengeId on the client
  const { answer, ...challenge } = await getCaptchaChallenge();
  return challenge;
}

export async function activateGate(gateId: string, activationCode: string, captchaSolution: string, challengeId: string, destinationCode: string) {
  const captchaResult = await solveCaptchaChallenge({ userInput: captchaSolution, challengeId });
  if (!captchaResult.success) {
    throw new Error('CAPTCHA verification failed. Please try again.');
  }

  const destinationResult = await validateDestinationCode({ destinationCode });
  if (!destinationResult.isValid) {
    throw new Error(`Invalid destination code: ${destinationResult.reason}`);
  }

  const diagnosticsResult = await runGateActivationDiagnostics({
    gateId,
    activationCode,
    captchaSolution, // The flow expects it, even if we've already verified.
  });

  if (!diagnosticsResult.activationStatus) {
    throw new Error(`Gate activation failed: ${diagnosticsResult.securityAnalysis}`);
  }

  return { ...diagnosticsResult, destination: destinationResult };
}

export async function rotateGimbal(rotationDegrees: number) {
  const result = await checkGimbalRotationSafety({ rotationDegrees });
  return result;
}

export async function generateWormhole() {
  const result = await compensateWormholeInterference({
    interferenceData: 'High-energy particle flux detected. Gravimetric distortions at 1.21 GW.',
    targetFrequency: '728.5 THz',
  });
  return result;
}
