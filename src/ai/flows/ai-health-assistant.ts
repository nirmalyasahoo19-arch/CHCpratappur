'use server';

/**
 * @fileOverview An AI health assistant that answers health-related questions.
 *
 * - aiHealthAssistant - A function that answers health-related questions.
 * - AIHealthAssistantInput - The input type for the aiHealthAssistant function.
 * - AIHealthAssistantOutput - The return type for the aiHealthAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIHealthAssistantInputSchema = z.object({
  question: z.string().describe('The health-related question to answer.'),
});
export type AIHealthAssistantInput = z.infer<typeof AIHealthAssistantInputSchema>;

const AIHealthAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the health-related question.'),
});
export type AIHealthAssistantOutput = z.infer<typeof AIHealthAssistantOutputSchema>;

export async function aiHealthAssistant(input: AIHealthAssistantInput): Promise<AIHealthAssistantOutput> {
  return aiHealthAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiHealthAssistantPrompt',
  input: {schema: AIHealthAssistantInputSchema},
  output: {schema: AIHealthAssistantOutputSchema},
  prompt: `You are a helpful AI health assistant. Answer the following health-related question: {{{question}}}`,
});

const aiHealthAssistantFlow = ai.defineFlow(
  {
    name: 'aiHealthAssistantFlow',
    inputSchema: AIHealthAssistantInputSchema,
    outputSchema: AIHealthAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
