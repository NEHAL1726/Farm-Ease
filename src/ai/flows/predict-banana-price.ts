'use server';

/**
 * @fileOverview AI-powered price prediction for bananas based on quality, quantity, and location.
 *
 * - predictBananaPrice - Predicts the price of bananas using AI based on provided details.
 * - PredictBananaPriceInput - The input type for the predictBananaPrice function.
 * - PredictBananaPriceOutput - The return type for the predictBananaPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictBananaPriceInputSchema = z.object({
  qualityGrade: z
    .string()
    .describe('The quality grade of the bananas (e.g., A, B, C).'),
  quantityKg: z.number().describe('The quantity of bananas in kilograms.'),
  location: z
    .string()
    .describe('The location where the bananas are being sold (e.g., Jalgaon).'),
  willAiHelp: z.boolean().describe('Use AI to predict the price.'),
});
export type PredictBananaPriceInput = z.infer<typeof PredictBananaPriceInputSchema>;

const PredictBananaPriceOutputSchema = z.object({
  predictedPricePerKg: z
    .number()
    .describe('The predicted price per kilogram of bananas.'),
  reason: z.string().describe('The reason for the predicted price.'),
});
export type PredictBananaPriceOutput = z.infer<typeof PredictBananaPriceOutputSchema>;


const qualityCheckTool = ai.defineTool({
  name: 'isBananaQualityUseful',
  description: 'Check if the banana quality is useful for generating reliable prices.',
  inputSchema: z.object({
    qualityGrade: z
      .string()
      .describe('The quality grade of the bananas (e.g., A, B, C).'),
  }),
  outputSchema: z.boolean(),
}, async (input) => {
  // Mock implementation: return true if the quality grade is A or B.
  return input.qualityGrade === 'A' || input.qualityGrade === 'B';
});

export async function predictBananaPrice(input: PredictBananaPriceInput): Promise<PredictBananaPriceOutput> {
  return predictBananaPriceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictBananaPricePrompt',
  input: {schema: PredictBananaPriceInputSchema},
  output: {schema: PredictBananaPriceOutputSchema},
  tools: [qualityCheckTool],
  prompt: `You are an AI assistant that predicts the price of bananas based on quality, quantity, and location.

  {% if willAiHelp %}
  The quality of the banana is useful for predicting prices, so use the available tools and information to predict the price.
  {% else %}
  The quality of the banana is not useful for predicting prices, provide a basic price estimate based on the existing data.
  {% endif %}

  Quality Grade: {{{qualityGrade}}}
  Quantity (kg): {{{quantityKg}}}
  Location: {{{location}}}

  Respond with a JSON object that contains the predicted price per kilogram and a reason for the prediction.
`,
});

const predictBananaPriceFlow = ai.defineFlow(
  {
    name: 'predictBananaPriceFlow',
    inputSchema: PredictBananaPriceInputSchema,
    outputSchema: PredictBananaPriceOutputSchema,
  },
  async input => {
    // Before calling the LLM, use the tool to determine if the quality is useful.
    const {output} = await prompt(input);
    return output!;
  }
);
