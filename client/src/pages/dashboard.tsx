import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";
import { TreePine, ArrowLeft, Loader2, CloudCog } from "lucide-react";

import { useEmissions } from "@/hooks/use-emissions";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RecommendationCard } from "@/components/recommendation-card";

export default function Dashboard() {
  const { data: emissions, isLoading, error } = useEmissions();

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

  if (error || !emissions) {
    return (
      <Layout>
        <div className="text-center py-20">
          <p className="text-destructive mb-4">Failed to load data.</p>
          <Link href="/" className="text-primary hover:underline font-medium">Return Home</Link>
        </div>
      </Layout>
    );
  }

  if (emissions.length === 0) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-md mx-auto">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <TreePine className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-3xl font-display font-bold mb-4">No Data Yet</h2>
          <p className="text-muted-foreground mb-8">
            You haven't calculated your carbon footprint yet. Enter your details to see your dashboard and get personalized recommendations.
          </p>
          <Link href="/">
            <a className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all">
              Calculate Now
            </a>
          </Link>
        </div>
      </Layout>
    );
  }

  // Use the most recent calculation
  const latest = emissions[emissions.length - 1];

  // Data for Pie Chart
  const pieData = [
    { name: 'Transport', value: latest.transportEmission, fill: 'hsl(199 89% 48%)' },
    { name: 'Electricity', value: latest.electricityEmission, fill: 'hsl(45 93% 47%)' },
    { name: 'Food', value: latest.foodEmission, fill: 'hsl(142 71% 40%)' },
    { name: 'Waste', value: latest.wasteEmission, fill: 'hsl(24 10% 50%)' },
  ].filter(d => d.value > 0); // Don't show zero values

  // Calculate equivalent trees (rough estimate: 1 tree absorbs ~21kg CO2/year)
  const treesNeeded = Math.ceil(latest.totalEmission / 21);

  // Comparison Data for Bar Chart (Mock average for context)
  const globalAverage = 4500; // Mock global average kg CO2/year
  const comparisonData = [
    {
      name: 'Total CO2',
      You: Math.round(latest.totalEmission),
      Average: globalAverage,
    }
  ];

  return (
    <Layout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Your Impact Dashboard</h1>
          <p className="text-muted-foreground mt-2">Based on your most recent entry.</p>
        </div>
        <Link href="/">
          <a className="hidden sm:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors bg-secondary px-4 py-2 rounded-lg hover:bg-secondary/80">
            <ArrowLeft className="w-4 h-4" /> Recalculate
          </a>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Total Emission Big Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2"
        >
          <Card className="h-full bg-gradient-to-br from-primary to-emerald-600 text-white border-none shadow-xl shadow-primary/20 overflow-hidden relative">
            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
              <CloudCog className="w-64 h-64" />
            </div>
            <CardContent className="p-8 flex flex-col justify-center h-full relative z-10">
              <p className="text-primary-foreground/80 font-medium uppercase tracking-wider text-sm mb-2">Total Estimated Footprint</p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-6xl md:text-7xl font-display font-extrabold tracking-tighter">
                  {Math.round(latest.totalEmission).toLocaleString()}
                </span>
                <span className="text-xl md:text-2xl font-medium text-primary-foreground/80">kg CO₂e/yr</span>
              </div>
              
              <div className="bg-black/10 backdrop-blur-md rounded-xl p-4 mt-auto inline-block max-w-max border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <TreePine className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/80">To offset this, you need approx.</p>
                    <p className="font-bold text-lg">{treesNeeded} mature trees</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Dynamic Recommendation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <RecommendationCard emission={latest} />
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Breakdown Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="font-display">Emission Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      formatter={(value: number) => [`${Math.round(value)} kg`, 'CO2']}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Comparison Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="font-display">Global Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={comparisonData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
                    <RechartsTooltip
                      cursor={{ fill: 'hsl(var(--muted)/0.5)' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                    />
                    <Legend />
                    <Bar dataKey="You" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} maxBarSize={60} />
                    <Bar dataKey="Average" fill="hsl(var(--muted-foreground)/0.3)" radius={[6, 6, 0, 0]} maxBarSize={60} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center text-sm text-muted-foreground mt-4">
                {latest.totalEmission > globalAverage 
                  ? "Your emissions are currently above the global average. Check the recommendations to improve!" 
                  : "Great job! Your emissions are below the global average."}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
}
