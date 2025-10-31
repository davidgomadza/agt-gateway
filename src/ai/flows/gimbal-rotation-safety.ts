'use server';
/**
 * @fileOverview An AI agent for ensuring safe gimbal rotation by preventing courses to hazardous or non-official coordinates.
 *
 * - checkGimbalRotationSafety - A function that checks the safety of the gimbal rotation.
 * - GimbalRotationInput - The input type for the checkGimbalRotationSafety function.
 * - GimbalRotationOutput - The return type for the checkGimbalRotationSafety function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GimbalRotationInputSchema = z.object({
  rotationDegrees: z
    .number()
    .describe("The degree of rotation for the gimbal.  Must be between 0 and 360.")
});
export type GimbalRotationInput = z.infer<typeof GimbalRotationInputSchema>;

const GimbalRotationOutputSchema = z.object({
  isSafe: z.boolean().describe('Whether the rotation is safe or not.'),
  reason: z.string().describe('The reason for the safety determination.'),
});
export type GimbalRotationOutput = z.infer<typeof GimbalRotationOutputSchema>;

export async function checkGimbalRotationSafety(input: GimbalRotationInput): Promise<GimbalRotationOutput> {
  return gimbalRotationSafetyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'gimbalRotationSafetyPrompt',
  input: {schema: GimbalRotationInputSchema},
  output: {schema: GimbalRotationOutputSchema},
  prompt: `You are an AI safety assistant specializing in ensuring safe gimbal rotations for interplanetary transit.

You will use this information to determine if the rotation is safe or not, based on whether the coordinates are to hazardous or non-official locations.

Respond with a determination as to whether the rotation is safe or not, and the reasoning behind it.

Rotation Degrees: {{{rotationDegrees}}}
`,
});

const gimbalRotationSafetyFlow = ai.defineFlow(
  {
    name: 'gimbalRotationSafetyFlow',
    inputSchema: GimbalRotationInputSchema,
    outputSchema: GimbalRotationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
