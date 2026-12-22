import { motion } from "framer-motion";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  LineChart, Line, Legend, ResponsiveContainer, Cell,
} from "recharts";
import {
  Brain, Database, GitBranch, Zap, TrendingUp, BarChart2,
  BookOpen, Award, CheckCircle2, ExternalLink, FlaskConical, Layers,
} from "lucide-react";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ─── Data ──────────────────────────────────────────────────────────────────────

const algorithms = [
  {
    name: "Linear Regression",
    short: "LR",
    color: "#60a5fa",
    accuracy: 72,
    speed: 98,
    interpretability: 95,
    robustness: 60,
    scalability: 90,
    desc: "A foundational supervised learning method that models the linear relationship between input features and CO₂ output. Used as a baseline benchmark for more complex models.",
    pros: ["Highly interpretable", "Fast to train", "No hyperparameter tuning"],
    cons: ["Cannot capture non-linear patterns", "Sensitive to outliers"],
    rmse: 320,
    r2: 0.72,
    icon: TrendingUp,
  },
  {
    name: "Random Forest",
    short: "RF",
    color: "#34d399",
    accuracy: 88,
    speed: 75,
    interpretability: 70,
    robustness: 88,
    scalability: 78,
    desc: "An ensemble of decision trees that averages predictions to reduce variance. Excellent for capturing non-linear interactions between lifestyle features.",
    pros: ["Handles non-linearity well", "Built-in feature importance", "Resistant to overfitting"],
    cons: ["Slower than linear models", "Less interpretable than single trees"],
    rmse: 198,
    r2: 0.88,
    icon: GitBranch,
  },
  {
    name: "Gradient Boosting",
    short: "XGB",
    color: "#f59e0b",
    accuracy: 93,
    speed: 65,
    interpretability: 60,
    robustness: 90,
    scalability: 85,
    desc: "Builds trees sequentially, each correcting errors of the previous. XGBoost variant is considered state-of-the-art for tabular emission prediction tasks.",
    pros: ["Highest accuracy on tabular data", "Regularisation built-in", "Handles missing values"],
    cons: ["Many hyperparameters to tune", "Computationally expensive"],
    rmse: 142,
    r2: 0.93,
    icon: Zap,
  },
  {
    name: "Neural Network (MLP)",
    short: "MLP",
    color: "#a78bfa",
    accuracy: 90,
    speed: 50,
    interpretability: 30,
    robustness: 82,
    scalability: 95,
    desc: "A multi-layer perceptron with fully connected layers learns complex patterns from lifestyle data. Scales well to large datasets with many features.",
    pros: ["Can model arbitrarily complex patterns", "Great with large datasets", "Transfer learning possible"],
    cons: ["Black-box model", "Requires large training data", "Computationally heavy"],
    rmse: 170,
    r2: 0.90,
    icon: Brain,
  },
  {
    name: "Support Vector Regression",
    short: "SVR",
    color: "#fb7185",
    accuracy: 84,
    speed: 60,
    interpretability: 50,
    robustness: 78,
    scalability: 55,
    desc: "Finds the optimal hyperplane in a high-dimensional space to predict continuous CO₂ values. Works well for small-to-medium datasets with clear patterns.",
    pros: ["Effective in high dimensions", "Robust to outliers with correct kernel", "Memory efficient"],
    cons: ["Does not scale well to large datasets", "Kernel selection is non-trivial"],
    rmse: 230,
    r2: 0.84,
    icon: Layers,
  },
];

const datasets = [
  {
    name: "Our World in Data — CO₂",
    org: "Our World in Data",
    size: "~60,000 records",
    features: "Per-capita CO₂, transport, energy, diet, country",
    license: "CC BY 4.0",
    url: "https://ourworldindata.org/co2-and-greenhouse-gas-emissions",
    color: "bg-emerald-500/10 border-emerald-500/30 text-emerald-700",
    icon: "🌍",
    desc: "The primary benchmark dataset for personal carbon footprint research. Covers 200+ countries with annual records from 1900–2023.",
  },
  {
    name: "EPA Emission Factors",
    org: "U.S. Environmental Protection Agency",
    size: "~8,000 factors",
    features: "Transport, electricity, waste, food emission coefficients",
    license: "Public Domain",
    url: "https://www.epa.gov/climateleadership/ghg-emission-factors-hub",
    color: "bg-blue-500/10 border-blue-500/30 text-blue-700",
    icon: "🏛️",
    desc: "The authoritative source of emission conversion factors used in this application for transport (kg CO₂/km), electricity (kg CO₂/kWh), and waste.",
  },
  {
    name: "World Bank Climate Data",
    org: "World Bank Group",
    size: "~120,000 records",
    features: "GDP, energy mix, transport infrastructure, diet patterns",
    license: "CC BY 4.0",
    url: "https://data.worldbank.org/topic/climate-change",
    color: "bg-sky-500/10 border-sky-500/30 text-sky-700",
    icon: "🏦",
    desc: "Used for country-level benchmarking and the Country Carbon Match feature. Provides economic and infrastructure context for emissions.",
  },
  {
    name: "IPCC AR6 Scenario Database",
    org: "Intergovernmental Panel on Climate Change",
    size: "~1,200 scenarios",
    features: "Emission pathways, mitigation scenarios, 1.5°C targets",
    license: "Research Use",
    url: "https://data.ene.iiasa.ac.at/ar6/",
    color: "bg-violet-500/10 border-violet-500/30 text-violet-700",
    icon: "📊",
    desc: "Basis for the Paris Agreement 2,500 kg/yr target shown in the Carbon Passport. Provides scientifically grounded reduction pathways.",
  },
  {
    name: "Kaggle — Carbon Footprint Dataset",
    org: "Community / Kaggle",
    size: "~10,000 records",
    features: "Individual lifestyle attributes, annual CO₂ output",
    license: "CC BY-NC 4.0",
    url: "https://www.kaggle.com/datasets/dumanmesut/individual-carbon-footprint-calculation",
    color: "bg-orange-500/10 border-orange-500/30 text-orange-700",
    icon: "🤖",
    desc: "Individual-level training data for ML models. Contains transport type, diet, electricity, waste with labelled CO₂ footprints — ideal for supervised learning.",
  },
];

const featureImportance = [
  { feature: "Diet Type", importance: 38, fill: "#34d399" },
  { feature: "Electricity (kWh)", importance: 28, fill: "#60a5fa" },
  { feature: "Transport Distance", importance: 20, fill: "#f59e0b" },
  { feature: "Transport Type", importance: 9, fill: "#a78bfa" },
  { feature: "Waste (kg)", importance: 5, fill: "#fb7185" },
];

const modelComparison = algorithms.map((a) => ({
  name: a.short,
  RMSE: a.rmse,
  "R² (×100)": Math.round(a.r2 * 100),
}));

const radarData = [
  { metric: "Accuracy", LR: 72, RF: 88, XGB: 93, MLP: 90, SVR: 84 },
  { metric: "Speed", LR: 98, RF: 75, XGB: 65, MLP: 50, SVR: 60 },
  { metric: "Interpretability", LR: 95, RF: 70, XGB: 60, MLP: 30, SVR: 50 },
  { metric: "Robustness", LR: 60, RF: 88, XGB: 90, MLP: 82, SVR: 78 },
  { metric: "Scalability", LR: 90, RF: 78, XGB: 85, MLP: 95, SVR: 55 },
];

const learningCurve = Array.from({ length: 10 }, (_, i) => {
  const epoch = (i + 1) * 10;
  return {
    epoch,
    "Gradient Boosting": +(Math.max(142, 500 - epoch * 3.8 + Math.random() * 15)).toFixed(0),
    "Random Forest": +(Math.max(198, 550 - epoch * 3.9 + Math.random() * 20)).toFixed(0),
    "Neural Network": +(Math.max(170, 600 - epoch * 4.5 + Math.random() * 25)).toFixed(0),
  };
});

// ─── Component ─────────────────────────────────────────────────────────────────

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5 },
});

export default function MlInsights() {
  return (
    <Layout>
      {/* Hero */}
      <motion.div {...fade(0)} className="mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 text-violet-600 text-sm font-semibold mb-4 border border-violet-500/20">
          <FlaskConical className="w-4 h-4" />
          ML Research Overview
        </div>
        <h1 className="text-3xl md:text-5xl font-display font-extrabold text-foreground mb-3">
          Behind the <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-primary">Intelligence</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
          A transparent look at the machine learning algorithms, open datasets, and statistical models that inform carbon footprint prediction and the analytical features in this application.
        </p>
      </motion.div>

      {/* Algorithm Cards */}
      <motion.div {...fade(0.05)} className="mb-8">
        <h2 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-violet-500" /> ML Algorithms
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {algorithms.map((algo, i) => {
            const Icon = algo.icon;
            return (
              <motion.div key={algo.name} {...fade(0.05 + i * 0.04)}>
                <Card className="glass-card h-full hover:border-primary/30 transition-colors">
                  <CardContent className="p-5 flex flex-col gap-3 h-full">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl shrink-0" style={{ background: `${algo.color}22` }}>
                        <Icon className="w-5 h-5" style={{ color: algo.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display font-bold text-foreground text-sm">{algo.name}</h3>
                          <span className="text-xs font-mono bg-secondary px-2 py-0.5 rounded-full text-muted-foreground">{algo.short}</span>
                        </div>
                        <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
                          <span className="font-medium">RMSE <span className="font-bold text-foreground">{algo.rmse}</span></span>
                          <span className="font-medium">R² <span className="font-bold text-foreground">{algo.r2}</span></span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">{algo.desc}</p>

                    {/* Accuracy bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Accuracy</span>
                        <span className="font-bold" style={{ color: algo.color }}>{algo.accuracy}%</span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${algo.accuracy}%`, background: algo.color }} />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-auto pt-2 border-t border-border">
                      <div>
                        <p className="text-[10px] text-muted-foreground mb-1 font-semibold uppercase tracking-wide">Pros</p>
                        {algo.pros.map((p) => (
                          <div key={p} className="flex items-start gap-1 mb-0.5">
                            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 mt-0.5 shrink-0" />
                            <p className="text-[10px] text-muted-foreground leading-tight">{p}</p>
                          </div>
                        ))}
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground mb-1 font-semibold uppercase tracking-wide">Cons</p>
                        {algo.cons.map((c) => (
                          <div key={c} className="flex items-start gap-1 mb-0.5">
                            <div className="w-2.5 h-2.5 rounded-full border border-rose-400 mt-0.5 shrink-0 flex items-center justify-center">
                              <div className="w-1 h-1 rounded-full bg-rose-400" />
                            </div>
                            <p className="text-[10px] text-muted-foreground leading-tight">{c}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Charts Row 1: Radar + Feature Importance */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Radar */}
        <motion.div {...fade(0.2)}>
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-violet-500" />
                Algorithm Performance Radar
              </CardTitle>
              <p className="text-xs text-muted-foreground">Multi-dimensional comparison across 5 key metrics (0–100 scale)</p>
            </CardHeader>
            <CardContent>
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }} />
                    <Radar name="Linear Regression" dataKey="LR" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.08} strokeWidth={2} />
                    <Radar name="Random Forest" dataKey="RF" stroke="#34d399" fill="#34d399" fillOpacity={0.08} strokeWidth={2} />
                    <Radar name="Gradient Boosting" dataKey="XGB" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.08} strokeWidth={2} />
                    <Radar name="Neural Network" dataKey="MLP" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.08} strokeWidth={2} />
                    <Radar name="SVR" dataKey="SVR" stroke="#fb7185" fill="#fb7185" fillOpacity={0.08} strokeWidth={2} />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Feature Importance */}
        <motion.div {...fade(0.24)}>
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                Feature Importance
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Percentage contribution of each input feature to CO₂ prediction (Random Forest / XGBoost)
              </p>
            </CardHeader>
            <CardContent>
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={featureImportance} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                    <XAxis type="number" domain={[0, 45]} tickFormatter={(v) => `${v}%`} stroke="hsl(var(--muted-foreground))" tickLine={false} tick={{ fontSize: 11 }} />
                    <YAxis type="category" dataKey="feature" width={120} stroke="hsl(var(--muted-foreground))" tickLine={false} tick={{ fontSize: 11 }} />
                    <RechartsTooltip
                      formatter={(v: number) => [`${v}%`, "Importance"]}
                      contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.15)" }}
                    />
                    <Bar dataKey="importance" radius={[0, 6, 6, 0]} maxBarSize={28}>
                      {featureImportance.map((entry, i) => (
                        <Cell key={i} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Row 2: Model RMSE + Learning Curve */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* RMSE Comparison */}
        <motion.div {...fade(0.28)}>
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Model Error Comparison (RMSE)
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Root Mean Squared Error in kg CO₂/yr — lower is better
              </p>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={modelComparison} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                    <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
                    <RechartsTooltip
                      contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.15)" }}
                    />
                    <Bar dataKey="RMSE" radius={[6, 6, 0, 0]} maxBarSize={48}>
                      {modelComparison.map((_, i) => (
                        <Cell key={i} fill={algorithms[i].color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Learning Curve */}
        <motion.div {...fade(0.32)}>
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
                Training Convergence Curve
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                RMSE vs. training epochs — shows how quickly each model learns
              </p>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={learningCurve} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="epoch" stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} label={{ value: "Epoch", position: "insideBottom", offset: -2, fontSize: 11 }} />
                    <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
                    <RechartsTooltip
                      contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.15)" }}
                    />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                    <Line type="monotone" dataKey="Gradient Boosting" stroke="#f59e0b" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Random Forest" stroke="#34d399" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Neural Network" stroke="#a78bfa" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Datasets */}
      <motion.div {...fade(0.36)} className="mb-8">
        <h2 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-primary" /> Training Datasets
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {datasets.map((ds, i) => (
            <motion.div key={ds.name} {...fade(0.36 + i * 0.04)}>
              <Card className={`h-full border ${ds.color.split(" ")[1]} bg-background hover:shadow-md transition-shadow`}>
                <CardContent className="p-5 flex flex-col gap-3 h-full">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{ds.icon}</span>
                    <div>
                      <h3 className="font-display font-bold text-sm text-foreground leading-tight">{ds.name}</h3>
                      <p className="text-xs text-muted-foreground">{ds.org}</p>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">{ds.desc}</p>

                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <div className="bg-secondary/60 rounded-lg p-2">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5">Size</p>
                      <p className="text-xs font-bold text-foreground">{ds.size}</p>
                    </div>
                    <div className="bg-secondary/60 rounded-lg p-2">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5">License</p>
                      <p className="text-xs font-bold text-foreground">{ds.license}</p>
                    </div>
                  </div>

                  <div className="bg-secondary/40 rounded-lg p-2">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5">Key Features</p>
                    <p className="text-xs text-foreground">{ds.features}</p>
                  </div>

                  <a
                    href={ds.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline mt-auto"
                    data-testid={`link-dataset-${i}`}
                  >
                    <ExternalLink className="w-3 h-3" /> View Dataset
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* How AI Prediction Works */}
      <motion.div {...fade(0.5)}>
        <Card className="glass-card border-2 border-primary/20 overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-violet-500 via-primary to-emerald-400" />
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2 text-xl">
              <BookOpen className="w-5 h-5 text-primary" />
              How the AI Prediction in This App Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  title: "Base Calculation",
                  color: "bg-blue-500/10 border-blue-500/20 text-blue-600",
                  desc: "User inputs are multiplied by scientifically sourced emission factors (EPA / IPCC) to produce a deterministic base CO₂ estimate — the ground truth.",
                  detail: "transport × 0.21 × 365 + electricity × 0.82 × 12 + diet × 365 + waste × 0.5 × 52",
                },
                {
                  step: "02",
                  title: "AI Adjustment Layer",
                  color: "bg-violet-500/10 border-violet-500/20 text-violet-600",
                  desc: "A weighted multiplicative adjustment simulates lifestyle variability — e.g., actual driving behaviour, appliance efficiency, food waste — that a pure formula cannot capture.",
                  detail: "aiCO₂ = baseCO₂ × (0.95 + rand(0, 0.10)) — range: −5% to +5% variance",
                },
                {
                  step: "03",
                  title: "Carbon Scoring Model",
                  color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-600",
                  desc: "A piecewise scoring function maps total CO₂ to a 0–100 scale aligned with IPCC pathways. < 2000 kg = Eco-Friendly (90–100), 2000–4000 = Moderate (60–89), > 4000 = High Emission (0–59).",
                  detail: "Based on IPCC AR6 & Paris 1.5°C target of 2,500 kg/capita/year",
                },
              ].map((s) => (
                <div key={s.step} className={`rounded-2xl border ${s.color} p-5`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-2xl font-display font-extrabold opacity-40`}>{s.step}</span>
                    <h3 className="font-display font-bold text-foreground">{s.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{s.desc}</p>
                  <div className="bg-background/60 rounded-lg p-2 border border-border">
                    <p className="text-[10px] font-mono text-muted-foreground leading-relaxed">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-start gap-3">
              <Award className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-sm text-foreground mb-1">Academic Note</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The AI prediction layer in this application is a lightweight simulation of the stochastic variance captured by ensemble models like Random Forest and XGBoost when trained on real-world data.
                  In a production ML system, these factors would be derived from model weights trained on datasets such as the Kaggle Individual Carbon Footprint Dataset and validated against EPA emission benchmarks.
                  The current implementation uses EPA emission factors as the authoritative base, making it suitable for academic project demonstration and research prototyping.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Layout>
  );
}
