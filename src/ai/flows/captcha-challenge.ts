// src/ai/flows/captcha-challenge.ts
'use server';
/**
 * @fileOverview A CAPTCHA challenge flow to prevent bot abuse.
 *
 * - solveCaptchaChallenge - A function that generates a CAPTCHA challenge and verifies the solution.
 * - CaptchaChallengeInput - The input type for the solveCaptchaChallenge function.
 * - CaptchaChallengeOutput - The return type for the solveCaptchaChallenge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CaptchaChallengeInputSchema = z.object({
  userInput: z
    .string()
    .describe('The user-provided solution to the CAPTCHA challenge.'),
  challengeId: z
    .string()
    .describe('The ID of the CAPTCHA challenge to verify.'),
});
export type CaptchaChallengeInput = z.infer<typeof CaptchaChallengeInputSchema>;

const CaptchaChallengeOutputSchema = z.object({
  success: z
    .boolean()
    .describe('Whether the CAPTCHA challenge was solved correctly.'),
});
export type CaptchaChallengeOutput = z.infer<typeof CaptchaChallengeOutputSchema>;

const GeneratedCaptchaSchema = z.object({
  challengeId: z.string().describe('Unique identifier for the CAPTCHA.'),
  question: z.string().describe('The CAPTCHA question to display to the user.'),
  answer: z.string().describe('The correct answer to the CAPTCHA question.'),
});

// Store generated CAPTCHAs in memory (replace with a database in production)
const captchaStore: Record<string, z.infer<typeof GeneratedCaptchaSchema>> = {};

async function generateCaptcha(): Promise<z.infer<typeof GeneratedCaptchaSchema>> {
  const captchaPrompt = ai.definePrompt({
    name: 'captchaPrompt',
    output: {schema: GeneratedCaptchaSchema},
    prompt: `You are a CAPTCHA generator. Generate a simple math question with a one-word or number answer. Ensure that the question is not ambiguous. Respond in JSON format. Here's the format:
    {
      "challengeId": "unique_id",
      "question": "What is 2 + 2?",
      "answer": "4"
    }
    `,
  });

  const {output} = await captchaPrompt({});
  if (!output) {
    throw new Error('Failed to generate CAPTCHA.');
  }
  captchaStore[output.challengeId] = output;
  return output;
}

export async function getCaptchaChallenge() {
  return await generateCaptcha();
}


export async function solveCaptchaChallenge(
  input: CaptchaChallengeInput
): Promise<CaptchaChallengeOutput> {
  return solveCaptchaChallengeFlow(input);
}

const solveCaptchaChallengeFlow = ai.defineFlow(
  {
    name: 'solveCaptchaChallengeFlow',
    inputSchema: CaptchaChallengeInputSchema,
    outputSchema: CaptchaChallengeOutputSchema,
  },
  async input => {
    const storedCaptcha = captchaStore[input.challengeId];

    if (!storedCaptcha) {
      return {success: false};
    }

    const isCorrect = input.userInput.trim().toLowerCase() === storedCaptcha.answer.toLowerCase();
    delete captchaStore[input.challengeId]; // Remove solved CAPTCHA

    return {success: isCorrect};
  }
);
