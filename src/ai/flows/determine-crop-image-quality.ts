'use server';

/**
 * @fileOverview Determines the quality of a crop image using AI.
 *
 * - determineCropImageQuality - A function that assesses the quality of a crop image.
 * - DetermineCropImageQualityInput - The input type for the determineCropImageQuality function.
 * - DetermineCropImageQualityOutput - The return type for the determineCropImageQuality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetermineCropImageQualityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // eslint-disable-line prettier/prettier
    ),
});
export type DetermineCropImageQualityInput = z.infer<
  typeof DetermineCropImageQualityInputSchema
>;

const DetermineCropImageQualityOutputSchema = z.object({
  qualityScore: z
    .number()
    .describe(
      'A score from 0 to 1 indicating the quality of the image, with 1 being the highest quality.'
    ),
  feedback: z
    .string()
    .describe(
      'Feedback on the image quality, suggesting improvements if necessary.'
    ),
  isSuitable: z
    .boolean()
    .describe(
      'Whether the image is suitable for listing, based on the quality score.'
    ),
});
export type DetermineCropImageQualityOutput = z.infer<
  typeof DetermineCropImageQualityOutputSchema
>;

export async function determineCropImageQuality(
  input: DetermineCropImageQualityInput
): Promise<DetermineCropImageQualityOutput> {
  return determineCropImageQualityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'determineCropImageQualityPrompt',
  input: {schema: DetermineCropImageQualityInputSchema},
  output: {schema: DetermineCropImageQualityOutputSchema},
  prompt: `You are an AI assistant that evaluates the quality of a crop image.

  Analyze the provided image and provide a quality score, feedback, and suitability for listing.

  Photo: {{media url=photoDataUri}}

  Consider the following aspects:
  - Clarity: Is the image clear and in focus?
  - Lighting: Is the lighting good, and are there any shadows or glare?
  - Composition: Is the crop well-framed and visible?
  - Obstructions: Are there any obstructions in the image?
  - Resolution: Is the resolution high enough to see the details?

  Based on your analysis, provide:
  - A qualityScore (0 to 1).
  - Feedback with specific suggestions to improve the image.
  - isSuitable (true or false) based on whether the image meets listing quality standards.

  Ensure that the output is in the correct JSON format as defined in the schema.
  `,
});

const determineCropImageQualityFlow = ai.defineFlow(
  {
    name: 'determineCropImageQualityFlow',
    inputSchema: DetermineCropImageQualityInputSchema,
    outputSchema: DetermineCropImageQualityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
