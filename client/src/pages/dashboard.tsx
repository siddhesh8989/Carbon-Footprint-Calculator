import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";
import {
  TreePine, ArrowLeft, Loader2, CloudCog, Brain, Gauge, Lightbulb,
  TrendingDown, Clock, Car, Zap, Utensils, Trash2,
} from "lucide-react";

import { useEmissions } from "@/hooks/use-emissions";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { RecommendationCard } from "@/components/recommendation-card";
import { CarbonPassport } from "@/components/carbon-passport";
import { type EmissionResult } from "@shared/schema";

const SCORE_COLORS: Record<string, string> = {
  "Eco-Friendly": "text-emerald-500",
  "Moderate": "text-amber-500",
  "High Emission": "text-red-500",
};

const SCORE_BG: Record<string, string> = {
  "Eco-Friendly": "from-emerald-500 to-green-400",
  "Moderate": "from-amber-500 to-yellow-400",
  "High Emission": "from-red-500 to-orange-400",
};

export default function Dashboard() {
  const { data: recentList, isLoading, error } = useEmissions();
  const [travelReduction, setTravelReduction] = useState(0);
  const [electricityReduction, setElectricityReduction] = useState(0);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
          <p className="text-muted-foreground font-medium animate-pulse">Loading your ecological footprint...</p>
        </div>
      </Layout>
    );
  }

  if (error || !recentList) {
    return (
      <Layout>
        <div className="text-center py-20">
          <p className="text-destructive mb-4">Failed to load data.</p>
          <Link href="/" className="text-primary hover:underline font-medium">Return Home</Link>
        </div>
      </Layout>
    );
  }

  if (recentList.length === 0) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-md mx-auto">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <TreePine className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-3xl font-display font-bold mb-4">No Data Yet</h2>
          <p className="text-muted-foreground mb-8">
            You haven't calculated your carbon footprint yet. Enter your details to see your personalized dashboard.
          </p>
          <Link
            href="/"
            className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all"
          >
            Calculate Now
          </Link>
        </div>
      </Layout>
    );
  }

  const latest: EmissionResult = recentList[0];
  const { carbonScore, totalCO2, aiCO2, transportEmission, electricityEmission, foodEmission, wasteEmission } = latest;

  const reducedTransport = transportEmission * (1 - travelReduction / 100);
  const reducedElectricity = electricityEmission * (1 - electricityReduction / 100);
  const reducedTotal = Math.round(reducedTransport + reducedElectricity + foodEmission + wasteEmission);
  const reduction = totalCO2 - reducedTotal;
  const reductionPct = totalCO2 > 0 ? Math.round((reduction / totalCO2) * 100) : 0;

  const pieData = [
    { name: "Transport", value: transportEmission, fill: "hsl(199 89% 48%)" },
    { name: "Electricity", value: electricityEmission, fill: "hsl(45 93% 47%)" },
    { name: "Food", value: foodEmission, fill: "hsl(142 71% 40%)" },
    { name: "Waste", value: wasteEmission, fill: "hsl(24 60% 50%)" },
  ].filter((d) => d.value > 0);

  const globalAverage = 4000;
  const comparisonData = [
    { name: "Your Footprint", CO2: totalCO2 },
    { name: "AI Predicted", CO2: aiCO2 },
    { name: "Global Avg", CO2: globalAverage },
  ];

  const treesNeeded = Math.ceil(totalCO2 / 21);

  return (
    <Layout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Carbon Footprint Calculator — Dashboard</h1>
          <p className="text-muted-foreground mt-2">Calculate, analyze and reduce your personal carbon footprint.</p>
        </div>
        <Link
          href="/"
          className="hidden sm:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors bg-secondary px-4 py-2 rounded-lg hover:bg-secondary/80"
          data-testid="link-recalculate"
        >
          <ArrowLeft className="w-4 h-4" /> Recalculate
        </Link>
      </div>

      {/* Row 1: Total CO2 + Carbon Score + AI Prediction */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Total CO2 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-1">
          <Card className="h-full bg-gradient-to-br from-primary to-emerald-600 text-white border-none shadow-xl shadow-primary/20 overflow-hidden relative">
            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
              <CloudCog className="w-48 h-48" />
            </div>
            <CardContent className="p-7 flex flex-col justify-between h-full relative z-10">
              <div>
                <p className="text-white/70 text-xs uppercase tracking-widest font-semibold mb-1">Total CO₂ Footprint</p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-display font-extrabold tracking-tighter" data-testid="text-total-co2">
                    {totalCO2.toLocaleString()}
                  </span>
                  <span className="text-lg font-medium text-white/70">kg/yr</span>
                </div>
              </div>
              <div className="bg-black/15 backdrop-blur-md rounded-xl p-3 border border-white/10 flex items-center gap-3 mt-4">
                <div className="p-2 bg-white/20 rounded-lg">
                  <TreePine className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/70">Offset requires approx.</p>
                  <p className="font-bold" data-testid="text-trees-needed">{treesNeeded} mature trees</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Carbon Score */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          <Card className={`h-full bg-gradient-to-br ${SCORE_BG[carbonScore.level]} text-white border-none shadow-xl overflow-hidden relative`}>
            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
              <Gauge className="w-48 h-48" />
            </div>
            <CardContent className="p-7 flex flex-col justify-between h-full relative z-10">
              <div>
                <p className="text-white/70 text-xs uppercase tracking-widest font-semibold mb-1">Carbon Score</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-5xl font-display font-extrabold" data-testid="text-carbon-score">
                    {carbonScore.score}
                  </span>
                  <span className="text-lg text-white/70">/ 100</span>
                </div>
              </div>
              <div className="bg-black/15 backdrop-blur-md rounded-xl p-3 border border-white/10 mt-4">
                <p className="text-xs text-white/70 mb-0.5">Classification</p>
                <p className="font-bold text-lg" data-testid="text-carbon-level">{carbonScore.level}</p>
                <div className="mt-2 bg-white/20 rounded-full h-2">
                  <div
                    className="bg-white rounded-full h-2 transition-all"
                    style={{ width: `${carbonScore.score}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Prediction */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
          <Card className="h-full bg-gradient-to-br from-violet-600 to-purple-700 text-white border-none shadow-xl overflow-hidden relative">
            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
              <Brain className="w-48 h-48" />
            </div>
            <CardContent className="p-7 flex flex-col justify-between h-full relative z-10">
              <div>
                <p className="text-white/70 text-xs uppercase tracking-widest font-semibold mb-1">AI Predicted CO₂</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-5xl font-display font-extrabold" data-testid="text-ai-co2">
                    {aiCO2.toLocaleString()}
                  </span>
                  <span className="text-lg text-white/70">kg/yr</span>
                </div>
              </div>
              <div className="bg-black/15 backdrop-blur-md rounded-xl p-3 border border-white/10 mt-4">
                <p className="text-xs text-white/70 mb-1">vs. Your Base Calculation</p>
                <p className="font-bold">
                  {aiCO2 > totalCO2
                    ? `+${(aiCO2 - totalCO2).toLocaleString()} kg higher`
                    : `${(totalCO2 - aiCO2).toLocaleString()} kg lower`}
                </p>
                <p className="text-xs text-white/60 mt-1">AI model applies weighted lifestyle adjustments</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Row 2: Insights + Recommendations */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Insights */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="glass-card h-full">
            <CardHeader className="pb-3">
              <CardTitle className="font-display flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" />
                Smart Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-5" data-testid="text-insights">{latest.insights}</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Transport", value: transportEmission, icon: Car, color: "bg-blue-500/10 text-blue-600" },
                  { label: "Electricity", value: electricityEmission, icon: Zap, color: "bg-amber-500/10 text-amber-600" },
                  { label: "Food", value: foodEmission, icon: Utensils, color: "bg-green-500/10 text-green-600" },
                  { label: "Waste", value: wasteEmission, icon: Trash2, color: "bg-orange-500/10 text-orange-600" },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div key={label} className={`rounded-xl p-3 ${color} flex items-center gap-2`} data-testid={`card-category-${label.toLowerCase()}`}>
                    <Icon className="w-4 h-4 shrink-0" />
                    <div>
                      <p className="text-xs font-medium opacity-70">{label}</p>
                      <p className="font-bold text-sm">{value.toLocaleString()} kg</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recommendations */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <RecommendationCard emission={latest} />
        </motion.div>
      </div>

      {/* Row 3: Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Pie Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="font-display">Emission Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={75}
                      outerRadius={105}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <RechartsTooltip
                      formatter={(value: number) => [`${Math.round(value).toLocaleString()} kg`, "CO₂/yr"]}
                      contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)" }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Comparison Bar Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="font-display">Global Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                    <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
                    <RechartsTooltip
                      cursor={{ fill: "hsl(var(--muted)/0.5)" }}
                      formatter={(value: number) => [`${value.toLocaleString()} kg`, "CO₂/yr"]}
                      contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)" }}
                    />
                    <Bar dataKey="CO2" radius={[6, 6, 0, 0]} maxBarSize={60}>
                      {comparisonData.map((entry, index) => (
                        <Cell
                          key={`bar-${index}`}
                          fill={
                            index === 0
                              ? "hsl(var(--primary))"
                              : index === 1
                              ? "hsl(270 70% 60%)"
                              : "hsl(var(--muted-foreground)/0.4)"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center text-sm text-muted-foreground mt-2">
                {totalCO2 > globalAverage
                  ? "Your emissions exceed the global average of 4,000 kg/yr."
                  : "You are below the global average of 4,000 kg/yr. Keep it up!"}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Row 4: Real-Time Simulation */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-primary" />
              Real-Time Reduction Simulator
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Car className="w-4 h-4 text-blue-500" /> Travel Reduction
                    </label>
                    <span className="text-sm font-bold text-primary" data-testid="text-travel-reduction">{travelReduction}%</span>
                  </div>
                  <Slider
                    value={[travelReduction]}
                    onValueChange={(v) => setTravelReduction(v[0])}
                    min={0}
                    max={100}
                    step={1}
                    className="w-full"
                    data-testid="slider-travel-reduction"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Reduce daily travel distance by {travelReduction}%
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" /> Electricity Reduction
                    </label>
                    <span className="text-sm font-bold text-primary" data-testid="text-electricity-reduction">{electricityReduction}%</span>
                  </div>
                  <Slider
                    value={[electricityReduction]}
                    onValueChange={(v) => setElectricityReduction(v[0])}
                    min={0}
                    max={100}
                    step={1}
                    className="w-full"
                    data-testid="slider-electricity-reduction"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Reduce monthly electricity usage by {electricityReduction}%
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-xl bg-secondary/60 p-4 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Original</p>
                  <p className="text-2xl font-display font-bold text-foreground" data-testid="text-sim-original">{totalCO2.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">kg CO₂/yr</p>
                </div>
                <div className="rounded-xl bg-primary/10 border border-primary/20 p-4 text-center">
                  <p className="text-xs text-primary uppercase tracking-wider mb-1 font-medium">Reduced</p>
                  <p className="text-2xl font-display font-bold text-primary" data-testid="text-sim-reduced">{reducedTotal.toLocaleString()}</p>
                  <p className="text-xs text-primary/70">kg CO₂/yr</p>
                </div>
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-center">
                  <p className="text-xs text-emerald-600 uppercase tracking-wider mb-1 font-medium">Improvement</p>
                  <p className="text-2xl font-display font-bold text-emerald-600" data-testid="text-sim-improvement">{reductionPct}%</p>
                  <p className="text-xs text-emerald-600/70">{reduction.toLocaleString()} kg saved</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Row 5: Carbon Passport */}
      <div className="mb-6">
        <CarbonPassport emission={latest} />
      </div>

      {/* Row 6: Recent Activity */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <Clock className="w-5 h-5 text-muted-foreground" />
              Recent Calculations
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentList.length === 0 ? (
              <p className="text-muted-foreground text-sm">No recent calculations yet.</p>
            ) : (
              <div className="space-y-3">
                {recentList.map((item, i) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                      i === 0 ? "border-primary/30 bg-primary/5" : "border-border bg-secondary/30"
                    }`}
                    data-testid={`row-recent-${item.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                      }`}>
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">
                          {item.totalCO2.toLocaleString()} kg CO₂/yr
                          {i === 0 && <span className="ml-2 text-xs text-primary font-medium">Latest</span>}
                        </p>
                        <p className="text-xs text-muted-foreground capitalize">
                          {item.transportType.replace("_", " ")} · {item.dietType.replace("_", " ")}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                        item.carbonScore.level === "Eco-Friendly"
                          ? "bg-emerald-500/15 text-emerald-600"
                          : item.carbonScore.level === "Moderate"
                          ? "bg-amber-500/15 text-amber-600"
                          : "bg-red-500/15 text-red-600"
                      }`} data-testid={`text-recent-level-${item.id}`}>
                        {item.carbonScore.level}
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">
                        Score: {item.carbonScore.score}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </Layout>
  );
}
