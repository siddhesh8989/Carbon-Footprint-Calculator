import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { insertEmissionSchema } from "@shared/schema";
import { z } from "zod";

const FACTORS = {
  transport: {
    car: 0.21,
    bike: 0.1,
    public_transport: 0.05,
  },
  electricity: 0.82,
  diet: {
    vegan: 0.8,
    vegetarian: 1.5,
    non_vegetarian: 3.0,
  },
  waste: 0.5,
};

function computeCarbonScore(totalCO2: number): { score: number; level: "Eco-Friendly" | "Moderate" | "High Emission" } {
  if (totalCO2 < 2000) {
    const score = Math.round(90 + ((2000 - totalCO2) / 2000) * 10);
    return { score: Math.min(score, 100), level: "Eco-Friendly" };
  } else if (totalCO2 <= 4000) {
    const score = Math.round(60 + ((4000 - totalCO2) / 2000) * 29);
    return { score, level: "Moderate" };
  } else {
    const score = Math.max(0, Math.round(59 - ((totalCO2 - 4000) / 4000) * 59));
    return { score, level: "High Emission" };
  }
}

function computeInsights(
  transport: number,
  electricity: number,
  food: number,
  waste: number
): string {
  const categories = [
    { name: "Transport", value: transport },
    { name: "Electricity", value: electricity },
    { name: "Food", value: food },
    { name: "Waste", value: waste },
  ];
  const highest = categories.reduce((a, b) => (b.value > a.value ? b : a));
  return `${highest.name} contributes the highest emissions due to high usage. Focus here for maximum impact.`;
}

function computeRecommendations(
  transport: number,
  electricity: number,
  food: number,
  waste: number,
  totalCO2: number
): { recommendations: string[]; potentialReduction: number } {
  const categories = [
    { name: "transport", value: transport },
    { name: "electricity", value: electricity },
    { name: "food", value: food },
    { name: "waste", value: waste },
  ];
  const highest = categories.reduce((a, b) => (b.value > a.value ? b : a));

  let recommendations: string[] = [];
  let potentialReduction = 0;

  if (highest.name === "transport") {
    recommendations = [
      "Switch to public transport or carpooling to reduce your commute emissions.",
      "Consider an electric vehicle (EV) for a significant long-term CO2 reduction.",
      "Walk or cycle for short trips under 3 km — zero emissions, great for health.",
    ];
    potentialReduction = Math.round(transport * 0.4);
  } else if (highest.name === "electricity") {
    recommendations = [
      "Replace traditional bulbs with LED lights — up to 75% energy savings.",
      "Unplug electronics when not in use to eliminate phantom power draw.",
      "Consider a smart thermostat or solar panels to cut electricity consumption.",
    ];
    potentialReduction = Math.round(electricity * 0.35);
  } else if (highest.name === "food") {
    recommendations = [
      "Adopt a plant-based diet — reducing meat intake is one of the biggest lifestyle changes you can make.",
      "Reduce red meat consumption by half to cut food emissions significantly.",
      "Buy local and seasonal produce to lower supply chain emissions.",
    ];
    potentialReduction = Math.round(food * 0.3);
  } else {
    recommendations = [
      "Compost organic waste to divert it from landfill and reduce methane emissions.",
      "Avoid single-use plastics — switch to reusable bags, bottles, and containers.",
      "Recycle and repurpose materials to extend product lifecycles.",
    ];
    potentialReduction = Math.round(waste * 0.5);
  }

  return { recommendations, potentialReduction };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post("/api/emissions", (req, res) => {
    try {
      const input = insertEmissionSchema.parse(req.body);

      const transportFactor =
        FACTORS.transport[input.transportType as keyof typeof FACTORS.transport] ?? 0;
      const transportEmission = input.travelDistance * transportFactor * 365;

      const electricityEmission = input.electricityConsumption * FACTORS.electricity * 12;

      const dietFactor =
        FACTORS.diet[input.dietType as keyof typeof FACTORS.diet] ?? 0;
      const foodEmission = dietFactor * 365;

      const wasteEmission = input.wasteGeneration * FACTORS.waste * 52;

      const totalCO2 = transportEmission + electricityEmission + foodEmission + wasteEmission;

      const aiMultiplier = 0.9 + 0.05 + Math.random() * 0.1;
      const aiCO2 = Math.round(totalCO2 * aiMultiplier);

      const carbonScore = computeCarbonScore(totalCO2);
      const insights = computeInsights(transportEmission, electricityEmission, foodEmission, wasteEmission);
      const { recommendations, potentialReduction } = computeRecommendations(
        transportEmission,
        electricityEmission,
        foodEmission,
        wasteEmission,
        totalCO2
      );

      const result = storage.createEmission({
        travelDistance: input.travelDistance,
        transportType: input.transportType,
        electricityConsumption: input.electricityConsumption,
        dietType: input.dietType,
        wasteGeneration: input.wasteGeneration,
        transportEmission: Math.round(transportEmission),
        electricityEmission: Math.round(electricityEmission),
        foodEmission: Math.round(foodEmission),
        wasteEmission: Math.round(wasteEmission),
        totalCO2: Math.round(totalCO2),
        aiCO2,
        carbonScore,
        insights,
        recommendations,
        potentialReduction,
      });

      res.status(201).json(result);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      console.error(err);
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/recent", (_req, res) => {
    res.json(storage.getRecentCalculations());
  });

  return httpServer;
}
