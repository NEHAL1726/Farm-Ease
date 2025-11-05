"use server";

import { determineCropImageQuality } from "@/ai/flows/determine-crop-image-quality";
import { predictBananaPrice } from "@/ai/flows/predict-banana-price";
import { z } from "zod";

const PredictPriceSchema = z.object({
  qualityGrade: z.string(),
  quantityKg: z.number(),
  location: z.string(),
});

export async function predictPriceAction(formData: FormData) {
  const rawData = {
    qualityGrade: formData.get("qualityGrade"),
    quantityKg: Number(formData.get("quantityKg")),
    location: formData.get("location"),
  };
  
  const validation = PredictPriceSchema.safeParse(rawData);

  if (!validation.success) {
    return { error: "Invalid input." };
  }
  
  try {
    const result = await predictBananaPrice({
      ...validation.data,
      willAiHelp: true, // Assuming AI is always helpful for this action
    });
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: "Failed to predict price. Please try again." };
  }
}

const AnalyzeImageSchema = z.object({
    photoDataUri: z.string().startsWith("data:image/"),
});

export async function analyzeImageAction(formData: FormData) {
    const rawData = {
        photoDataUri: formData.get("photoDataUri"),
    };

    const validation = AnalyzeImageSchema.safeParse(rawData);

    if (!validation.success) {
        return { error: "Invalid image data." };
    }

    try {
        const result = await determineCropImageQuality(validation.data);
        return { data: result };
    } catch (e) {
        console.error(e);
        return { error: "Failed to analyze image. Please try again." };
    }
}
