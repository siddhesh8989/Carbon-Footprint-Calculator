import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type EmissionInput } from "@shared/routes";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useEmissions() {
  return useQuery({
    queryKey: [api.emissions.list.path],
    queryFn: async () => {
      const res = await fetch(api.emissions.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch emissions");
      const data = await res.json();
      return parseWithLogging(api.emissions.list.responses[200], data, "emissions.list");
    },
  });
}

export function useCreateEmission() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: EmissionInput) => {
      const validated = api.emissions.create.input.parse(data);
      const res = await fetch(api.emissions.create.path, {
        method: api.emissions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.emissions.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to calculate emissions");
      }
      
      const responseData = await res.json();
      return parseWithLogging(api.emissions.create.responses[201], responseData, "emissions.create");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.emissions.list.path] });
    },
  });
}
