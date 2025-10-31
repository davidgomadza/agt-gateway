'use server';
/**
 * @fileOverview A Genkit flow to analyze and dynamically compensate for wormhole interference using generative AI.
 *
 * - compensateWormholeInterference - A function that handles the wormhole interference compensation process.
 * - CompensateWormholeInterferenceInput - The input type for the compensateWormholeInterference function.
 * - CompensateWormholeInterferenceOutput - The return type for the compensateWormholeInterference function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompensateWormholeInterferenceInputSchema = z.object({
  interferenceData: z
    .string()
    .describe("Data representing the interference detected during wormhole generation."),
  targetFrequency: z.string().describe("The target frequency for a stable wormhole connection."),
});
export type CompensateWormholeInterferenceInput = z.infer<
  typeof CompensateWormholeInterferenceInputSchema
>;

const CompensateWormholeInterferenceOutputSchema = z.object({
  compensatedFrequency: z
    .string()
    .describe("The adjusted frequency to compensate for the detected interference."),
  stabilityScore: z
    .number()
    .describe("A score indicating the stability of the wormhole connection after compensation."),
});
export type CompensateWormholeInterferenceOutput = z.infer<
  typeof CompensateWormholeInterferenceOutputSchema
>;

export async function compensateWormholeInterference(
  input: CompensateWormholeInterferenceInput
): Promise<CompensateWormholeInterferenceOutput> {
  return compensateWormholeInterferenceFlow(input);
}

const compensateWormholeInterferencePrompt = ai.definePrompt({
  name: 'compensateWormholeInterferencePrompt',
  input: {schema: CompensateWormholeInterferenceInputSchema},
  output: {schema: CompensateWormholeInterferenceOutputSchema},
  prompt: `You are an AI expert in wormhole physics and interference compensation.

You are tasked with analyzing interference data and determining the optimal frequency adjustment to stabilize a wormhole connection to Plaza Villa on Mars.

Analyze the following interference data: {{{interferenceData}}}

The target frequency for the connection is: {{{targetFrequency}}}

Based on your analysis, provide a compensated frequency and a stability score (0-100) indicating the connection's stability.

Compensated Frequency: 
Stability Score: `,
});

const compensateWormholeInterferenceFlow = ai.defineFlow(
  {
    name: 'compensateWormholeInterferenceFlow',
    inputSchema: CompensateWormholeInterferenceInputSchema,
    outputSchema: CompensateWormholeInterferenceOutputSchema,
  },
  async input => {
    const {output} = await compensateWormholeInterferencePrompt(input);
    return output!;
  }
);
