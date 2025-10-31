'use server';
/**
 * @fileOverview A Genkit flow to validate a destination code and extract the destination name.
 *
 * - validateDestinationCode - A function that analyzes a destination code.
 * - ValidateDestinationCodeInput - The input type for the validateDestinationCode function.
 * - ValidateDestinationCodeOutput - The return type for the validateDestinationCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateDestinationCodeInputSchema = z.object({
  destinationCode: z
    .string()
    .describe('The destination code for the gate transit.'),
});
export type ValidateDestinationCodeInput = z.infer<
  typeof ValidateDestinationCodeInputSchema
>;

const ValidateDestinationCodeOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the destination code is valid.'),
  destinationName: z
    .string()
    .describe('The name of the destination (e.g., "Mars", "Construct").'),
  reason: z.string().describe('The reason for the validation result.'),
});
export type ValidateDestinationCodeOutput = z.infer<
  typeof ValidateDestinationCodeOutputSchema
>;

export async function validateDestinationCode(
  input: ValidateDestinationCodeInput
): Promise<ValidateDestinationCodeOutput> {
  return validateDestinationCodeFlow(input);
}

const validateDestinationCodePrompt = ai.definePrompt({
  name: 'validateDestinationCodePrompt',
  input: {schema: ValidateDestinationCodeInputSchema},
  output: {schema: ValidateDestinationCodeOutputSchema},
  prompt: `You are a gate system AI. Your task is to validate a destination code.
There are two valid codes:
1. Mars: 000888888888888888886789028678902867890286789028678888888777666555444333222111000867810236782345678901
2. Construct: constructnearstayat00008882867890386789028678902867890286789028738678902867890286789028000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000067890283.start(ejectoutfor26386onlythenautobacktoearthadaybeforenotafter.start

Analyze the provided destination code: {{{destinationCode}}}

If the code matches one of the valid codes, return isValid: true, the correct destinationName, and a success reason.
If it does not match, return isValid: false, destinationName: "Unknown", and a failure reason.
`,
});

const validateDestinationCodeFlow = ai.defineFlow(
  {
    name: 'validateDestinationCodeFlow',
    inputSchema: ValidateDestinationCodeInputSchema,
    outputSchema: ValidateDestinationCodeOutputSchema,
  },
  async input => {
    const {output} = await validateDestinationCodePrompt(input);
    return output!;
  }
);
