import { z } from "zod";

export const insertEmissionSchema = z.object({
  travelDistance: z.coerce.number().min(0, "Distance must be positive"),
  transportType: z.enum(["car", "bike", "public_transport"]),
  electricityConsumption: z.coerce.number().min(0, "Consumption must be positive"),
  dietType: z.enum(["vegetarian", "non_vegetarian", "vegan"]),
  wasteGeneration: z.coerce.number().min(0, "Waste must be positive"),
});

export const carbonScoreSchema = z.object({
  score: z.number(),
  level: z.enum(["Eco-Friendly", "Moderate", "High Emission"]),
});

export const emissionResultSchema = z.object({
  id: z.number(),
  travelDistance: z.number(),
  transportType: z.string(),
  electricityConsumption: z.number(),
  dietType: z.string(),
  wasteGeneration: z.number(),
  transportEmission: z.number(),
  electricityEmission: z.number(),
  foodEmission: z.number(),
  wasteEmission: z.number(),
  totalCO2: z.number(),
  aiCO2: z.number(),
  carbonScore: carbonScoreSchema,
  insights: z.string(),
  recommendations: z.array(z.string()),
  potentialReduction: z.number(),
  createdAt: z.string(),
});

export type InsertEmission = z.infer<typeof insertEmissionSchema>;
export type EmissionResult = z.infer<typeof emissionResultSchema>;
export type CarbonScore = z.infer<typeof carbonScoreSchema>;
