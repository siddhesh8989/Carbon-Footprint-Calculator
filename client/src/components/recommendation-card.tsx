import { Lightbulb, Car, Zap, Utensils, Trash2, CheckCircle2 } from "lucide-react";
import { type EmissionResult } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function RecommendationCard({ emission }: { emission: EmissionResult }) {
  const categories = [
    { name: "Transport", value: emission.transportEmission, icon: Car, color: "text-blue-500", bg: "bg-blue-500/10" },
    { name: "Electricity", value: emission.electricityEmission, icon: Zap, color: "text-amber-500", bg: "bg-amber-500/10" },
    { name: "Food", value: emission.foodEmission, icon: Utensils, color: "text-green-500", bg: "bg-green-500/10" },
    { name: "Waste", value: emission.wasteEmission, icon: Trash2, color: "text-orange-500", bg: "bg-orange-500/10" },
  ];

  const highest = categories.reduce((prev, current) =>
    prev.value > current.value ? prev : current
  );

  const Icon = highest.icon;

  return (
    <Card className="glass-card h-full">
      <CardHeader className="pb-3">
        <CardTitle className="font-display flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          Smart Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className={`flex items-center gap-3 p-3 rounded-xl ${highest.bg}`}>
          <div className={`p-2 rounded-lg bg-white/20 ${highest.color}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Highest Impact</p>
            <p className={`font-bold ${highest.color}`}>{highest.name}</p>
          </div>
        </div>

        <div className="space-y-3">
          {emission.recommendations.map((rec, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <p className="text-sm text-muted-foreground leading-relaxed">{rec}</p>
            </div>
          ))}
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 mt-2">
          <p className="text-xs text-muted-foreground mb-1">Potential annual reduction</p>
          <p className="text-lg font-bold text-primary">
            {emission.potentialReduction.toLocaleString()} kg CO₂/yr
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
