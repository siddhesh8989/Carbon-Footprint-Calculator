import { type EmissionResult } from "@shared/schema";

const recentCalculations: EmissionResult[] = [];
let nextId = 1;

export const storage = {
  createEmission(data: Omit<EmissionResult, "id" | "createdAt">): EmissionResult {
    const result: EmissionResult = {
      ...data,
      id: nextId++,
      createdAt: new Date().toISOString(),
    };
    recentCalculations.unshift(result);
    if (recentCalculations.length > 5) recentCalculations.pop();
    return result;
  },

  getRecentCalculations(): EmissionResult[] {
    return recentCalculations;
  },
};
