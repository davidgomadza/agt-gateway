// Gate Activation Diagnostics Flow
'use server';

/**
 * @fileOverview Implements a Genkit flow for gate activation diagnostics, incorporating generative AI for enhanced security and reliability.
 *
 * - `runGateActivationDiagnostics` -  A function that orchestrates the gate activation diagnostic process.
 * - `GateActivationDiagnosticsInput` - The input type for the runGateActivationDiagnostics function.
 * - `GateActivationDiagnosticsOutput` - The return type for the runGateActivationDiagnostics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GateActivationDiagnosticsInputSchema = z.object({
  gateId: z.string().describe('The unique identifier for the Mars Gate.'),
  activationCode: z.string().describe('The activation code provided by the user.'),
  captchaSolution: z.string().describe('The solution to the CAPTCHA challenge.'),
});

export type GateActivationDiagnosticsInput = z.infer<typeof GateActivationDiagnosticsInputSchema>;

const GateActivationDiagnosticsOutputSchema = z.object({
  diagnosticReport: z.string().describe('A comprehensive report of the gate activation diagnostics.'),
  activationStatus: z.boolean().describe('Indicates whether the gate activation was successful.'),
  securityAnalysis: z.string().describe('Details any security vulnerabilities detected during the process.'),
});

export type GateActivationDiagnosticsOutput = z.infer<typeof GateActivationDiagnosticsOutputSchema>;


export async function runGateActivationDiagnostics(input: GateActivationDiagnosticsInput): Promise<GateActivationDiagnosticsOutput> {
  return gateActivationDiagnosticsFlow(input);
}

const gateActivationPrompt = ai.definePrompt({
  name: 'gateActivationPrompt',
  input: { schema: GateActivationDiagnosticsInputSchema },
  output: { schema: GateActivationDiagnosticsOutputSchema },
  prompt: `You are a highly advanced AI system responsible for conducting thorough diagnostics during the activation of the Mars Gate.

  Your primary goal is to ensure a secure and reliable transit process by performing internal diagnostics, code obfuscation, key confirmation, and bypass sequence checks.

  Analyze the following information to generate a comprehensive diagnostic report and determine the activation status:

  Gate ID: {{{gateId}}}
  Activation Code: {{{activationCode}}}
  CAPTCHA Solution: {{{captchaSolution}}}

  Based on your analysis, provide a detailed security analysis outlining any potential vulnerabilities detected during the activation process.

  Ensure that the diagnostic report includes details of the code obfuscation process, key confirmation results, and the success or failure of any bypass sequences initiated.

  Return the diagnostic report, activation status, and security analysis in the following JSON format:
  {
    "diagnosticReport": "...",
    "activationStatus": true | false,
    "securityAnalysis": "..."
  }`,
});

const gateActivationDiagnosticsFlow = ai.defineFlow(
  {
    name: 'gateActivationDiagnosticsFlow',
    inputSchema: GateActivationDiagnosticsInputSchema,
    outputSchema: GateActivationDiagnosticsOutputSchema,
  },
  async input => {
    const { output } = await gateActivationPrompt(input);
    return output!;
  }
);
