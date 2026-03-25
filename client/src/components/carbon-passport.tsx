import { motion } from "framer-motion";
import { Globe, Plane, TreePine, Flame, Target, Shield, Leaf, Wind, Zap, Car, Coffee, Award } from "lucide-react";
import { type EmissionResult } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ── Eco Archetype ─────────────────────────────────────────────────────────────

interface Archetype {
  title: string;
  badge: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  border: string;
  desc: string;
  tip: string;
}

function getArchetype(result: EmissionResult): Archetype {
  const { totalCO2, transportEmission, electricityEmission, foodEmission, wasteEmission } = result;
  const max = Math.max(transportEmission, electricityEmission, foodEmission, wasteEmission);

  if (totalCO2 < 1200) {
    return {
      title: "Eco Warrior",
      badge: "Carbon Champion",
      icon: Shield,
      color: "text-emerald-600",
      bg: "from-emerald-500/20 to-teal-500/10",
      border: "border-emerald-400/40",
      desc: "You're among the world's most sustainable citizens. Your carbon habits set the benchmark others strive for.",
      tip: "Share your lifestyle to inspire others — you're already winning.",
    };
  }
  if (totalCO2 < 2000 && max === transportEmission) {
    return {
      title: "Green Commuter",
      badge: "Low-Impact Traveler",
      icon: Car,
      color: "text-blue-600",
      bg: "from-blue-500/20 to-cyan-500/10",
      border: "border-blue-400/40",
      desc: "Your travel-conscious lifestyle keeps your footprint impressively low. Mindful mobility is your superpower.",
      tip: "Try swapping one trip a week to cycling or walking to push even lower.",
    };
  }
  if (max === foodEmission && foodEmission > totalCO2 * 0.45) {
    return {
      title: "Omnivore Impact",
      badge: "Food-Driven Profile",
      icon: Coffee,
      color: "text-orange-600",
      bg: "from-orange-500/20 to-amber-500/10",
      border: "border-orange-400/40",
      desc: "Your diet is the single biggest driver of your emissions. A few meatless days per week can have enormous impact.",
      tip: "Replacing one meat meal a day with plant-based food can cut food emissions by up to 30%.",
    };
  }
  if (max === electricityEmission && electricityEmission > totalCO2 * 0.4) {
    return {
      title: "Energy Enthusiast",
      badge: "Tech-Heavy Lifestyle",
      icon: Zap,
      color: "text-yellow-600",
      bg: "from-yellow-500/20 to-amber-500/10",
      border: "border-yellow-400/40",
      desc: "Your electricity usage dominates your footprint. High-tech living has a cost — but it's fixable with smart habits.",
      tip: "Switch to renewable energy tariffs and install smart plugs to cut usage automatically.",
    };
  }
  if (max === transportEmission && totalCO2 > 5000) {
    return {
      title: "Road Warrior",
      badge: "High-Mile Traveler",
      icon: Plane,
      color: "text-red-600",
      bg: "from-red-500/20 to-rose-500/10",
      border: "border-red-400/40",
      desc: "Frequent long-distance travel defines your carbon story. Your commute and trips are your biggest lever to pull.",
      tip: "One long-haul flight can dwarf months of everyday emissions. Consider alternatives where possible.",
    };
  }
  if (totalCO2 < 3500) {
    return {
      title: "Urban Balancer",
      badge: "Balanced Profile",
      icon: Leaf,
      color: "text-teal-600",
      bg: "from-teal-500/20 to-green-500/10",
      border: "border-teal-400/40",
      desc: "You have a well-rounded, moderate footprint. No single category dominates — consistent small changes will compound.",
      tip: "Focus on whichever category costs the most — even a 20% reduction there will move your score significantly.",
    };
  }
  if (totalCO2 < 6000) {
    return {
      title: "Carbon Moderate",
      badge: "Average Impact",
      icon: Wind,
      color: "text-sky-600",
      bg: "from-sky-500/20 to-blue-500/10",
      border: "border-sky-400/40",
      desc: "Your footprint sits near the global average. You have clear headroom to make a meaningful difference.",
      tip: "Cutting your top two emission categories by 25% each would bring you below the global average.",
    };
  }
  return {
    title: "Carbon Giant",
    badge: "High-Impact Lifestyle",
    icon: Flame,
    color: "text-rose-600",
    bg: "from-rose-500/20 to-red-500/10",
    border: "border-rose-400/40",
    desc: "Your lifestyle generates significantly more CO₂ than the global average. The good news — the higher you are, the bigger your potential reduction.",
    tip: "Start with the single biggest category and apply 3 changes this month.",
  };
}

// ── Country Match ─────────────────────────────────────────────────────────────

interface Country {
  name: string;
  flag: string;
  avg: number;
}

const COUNTRIES: Country[] = [
  { name: "India", flag: "🇮🇳", avg: 800 },
  { name: "Vietnam", flag: "🇻🇳", avg: 1100 },
  { name: "Nigeria", flag: "🇳🇬", avg: 1300 },
  { name: "Brazil", flag: "🇧🇷", avg: 1700 },
  { name: "Indonesia", flag: "🇮🇩", avg: 2000 },
  { name: "Mexico", flag: "🇲🇽", avg: 2400 },
  { name: "China", flag: "🇨🇳", avg: 3000 },
  { name: "France", flag: "🇫🇷", avg: 3800 },
  { name: "Global Avg", flag: "🌍", avg: 4000 },
  { name: "Spain", flag: "🇪🇸", avg: 4400 },
  { name: "United Kingdom", flag: "🇬🇧", avg: 5000 },
  { name: "Germany", flag: "🇩🇪", avg: 5800 },
  { name: "Japan", flag: "🇯🇵", avg: 6200 },
  { name: "South Korea", flag: "🇰🇷", avg: 7000 },
  { name: "Canada", flag: "🇨🇦", avg: 8500 },
  { name: "United States", flag: "🇺🇸", avg: 9500 },
  { name: "Australia", flag: "🇦🇺", avg: 11000 },
];

function getCountryMatch(totalCO2: number): Country {
  return COUNTRIES.reduce((closest, country) => {
    return Math.abs(country.avg - totalCO2) < Math.abs(closest.avg - totalCO2) ? country : closest;
  });
}

// ── Lifetime Projection ───────────────────────────────────────────────────────

interface Milestone {
  years: number;
  totalKg: number;
  flights: number;
  carKm: number;
  trees: number;
}

function getProjections(totalCO2: number): Milestone[] {
  return [10, 20, 30].map((years) => {
    const totalKg = totalCO2 * years;
    return {
      years,
      totalKg: Math.round(totalKg),
      flights: Math.round(totalKg / 255),       // ~255 kg CO2 per economy flight (short-haul)
      carKm: Math.round(totalKg / 0.21 / 1000), // km in thousands
      trees: Math.round(totalKg / 21),
    };
  });
}

const PARIS_TARGET = 2500; // kg/yr — aligned with 1.5°C pathway

// ── Component ─────────────────────────────────────────────────────────────────

export function CarbonPassport({ emission }: { emission: EmissionResult }) {
  const archetype = getArchetype(emission);
  const country = getCountryMatch(emission.totalCO2);
  const projections = getProjections(emission.totalCO2);
  const parisGap = emission.totalCO2 - PARIS_TARGET;
  const parisAligned = emission.totalCO2 <= PARIS_TARGET;
  const ArchetypeIcon = archetype.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <Card className="glass-card overflow-hidden border-2 border-primary/20">
        {/* Header bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary via-emerald-400 to-teal-400" />

        <CardHeader className="pb-2">
          <CardTitle className="font-display flex items-center gap-2 text-xl">
            <Award className="w-6 h-6 text-primary" />
            Your Carbon Passport
            <span className="ml-auto text-xs font-normal text-muted-foreground bg-secondary px-2 py-1 rounded-full">
              Unique to your profile
            </span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            A personalised identity card for your environmental footprint — no other calculator does this.
          </p>
        </CardHeader>

        <CardContent className="grid lg:grid-cols-3 gap-6 pt-2">

          {/* ── Eco Archetype ── */}
          <div
            className={`rounded-2xl bg-gradient-to-br ${archetype.bg} border ${archetype.border} p-5 flex flex-col gap-4`}
            data-testid="card-archetype"
          >
            <div className="flex items-start gap-3">
              <div className={`p-3 rounded-xl bg-white/50 dark:bg-white/10 ${archetype.color}`}>
                <ArchetypeIcon className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Eco Archetype</p>
                <h3 className={`text-xl font-display font-extrabold ${archetype.color}`} data-testid="text-archetype-title">
                  {archetype.title}
                </h3>
                <span className="text-xs bg-white/40 dark:bg-white/10 rounded-full px-2 py-0.5 font-medium">
                  {archetype.badge}
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{archetype.desc}</p>
            <div className="mt-auto pt-2 border-t border-black/10 dark:border-white/10">
              <p className="text-xs font-semibold text-muted-foreground mb-1">Pro Tip</p>
              <p className="text-xs text-foreground/80 leading-relaxed">{archetype.tip}</p>
            </div>
          </div>

          {/* ── Country Match ── */}
          <div className="rounded-2xl border border-border bg-secondary/30 p-5 flex flex-col gap-4" data-testid="card-country-match">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Country Carbon Match</p>
            </div>

            <div className="text-center py-3">
              <div className="text-6xl mb-2" data-testid="text-country-flag">{country.flag}</div>
              <p className="text-lg font-display font-bold text-foreground" data-testid="text-country-name">
                {country.name}
              </p>
              <p className="text-sm text-muted-foreground">
                avg. {country.avg.toLocaleString()} kg CO₂/yr
              </p>
            </div>

            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              Your lifestyle footprint of{" "}
              <span className="font-bold text-foreground">{emission.totalCO2.toLocaleString()} kg/yr</span>{" "}
              most closely matches an average citizen of{" "}
              <span className="font-bold text-foreground">{country.name}</span>.
            </p>

            {/* Paris Accord status */}
            <div className={`rounded-xl p-3 flex items-start gap-2 mt-auto ${
              parisAligned
                ? "bg-emerald-500/15 border border-emerald-500/30"
                : "bg-amber-500/15 border border-amber-500/30"
            }`}>
              <Target className={`w-4 h-4 mt-0.5 shrink-0 ${parisAligned ? "text-emerald-600" : "text-amber-600"}`} />
              <div>
                <p className={`text-xs font-bold ${parisAligned ? "text-emerald-700" : "text-amber-700"}`}>
                  Paris 1.5°C Target: {PARIS_TARGET.toLocaleString()} kg/yr
                </p>
                <p className="text-xs text-muted-foreground">
                  {parisAligned
                    ? "You are aligned with the Paris Agreement target."
                    : `You need to cut ${parisGap.toLocaleString()} kg/yr to reach the climate target.`}
                </p>
              </div>
            </div>
          </div>

          {/* ── Lifetime Projection ── */}
          <div className="rounded-2xl border border-border bg-secondary/30 p-5 flex flex-col gap-4" data-testid="card-lifetime-projection">
            <div className="flex items-center gap-2">
              <TreePine className="w-5 h-5 text-primary" />
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Lifetime Projection</p>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              If your habits remain unchanged, here's the cumulative impact over your lifetime:
            </p>

            <div className="flex flex-col gap-3 flex-1">
              {projections.map((m) => (
                <div
                  key={m.years}
                  className="rounded-xl border border-border bg-background/50 p-3"
                  data-testid={`card-projection-${m.years}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">{m.years} Years</span>
                    <span className="text-sm font-extrabold font-display">{(m.totalKg / 1000).toFixed(1)}t CO₂</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-center">
                    <div>
                      <p className="text-xs font-bold text-foreground">{m.flights}</p>
                      <p className="text-[10px] text-muted-foreground leading-tight">✈️ flights</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">{m.carKm}k</p>
                      <p className="text-[10px] text-muted-foreground leading-tight">🚗 km driven</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">{m.trees}</p>
                      <p className="text-[10px] text-muted-foreground leading-tight">🌳 trees to offset</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </CardContent>
      </Card>
    </motion.div>
  );
}
