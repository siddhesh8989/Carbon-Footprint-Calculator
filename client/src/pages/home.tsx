import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { Car, Zap, Utensils, Trash2, ArrowRight, Loader2, LeafyGreen } from "lucide-react";
import { motion } from "framer-motion";

import { useCreateEmission } from "@/hooks/use-emissions";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

// Schema for the form, coercing strings to numbers for API
const formSchema = z.object({
  travelDistance: z.coerce.number().min(0, "Distance must be positive"),
  transportType: z.enum(["car", "bike", "public_transport"]),
  electricityConsumption: z.coerce.number().min(0, "Consumption must be positive"),
  dietType: z.enum(["vegetarian", "non_vegetarian", "vegan"]),
  wasteGeneration: z.coerce.number().min(0, "Waste must be positive"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Home() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createEmission = useCreateEmission();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      travelDistance: 0,
      transportType: "car",
      electricityConsumption: 0,
      dietType: "non_vegetarian",
      wasteGeneration: 0,
    },
  });

  async function onSubmit(data: FormValues) {
    try {
      await createEmission.mutateAsync(data);
      toast({
        title: "Calculation Complete!",
        description: "Your carbon footprint has been analyzed.",
      });
      setLocation("/dashboard");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  return (
    <Layout>
      <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)] py-8">
        
        {/* Left Column: Copy & Art */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-2">
            <LeafyGreen className="w-4 h-4" />
            <span>UN Sustainable Development Goal 13 — Climate Action</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-tight text-foreground">
            Carbon Footprint <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">Calculator</span>
          </h1>
          
          <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
            Calculate, analyze and reduce your personal carbon footprint. Input your daily habits across transport, electricity, diet, and waste to receive personalized sustainability insights.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
                <Car className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-foreground">Transport</h3>
              <p className="text-sm text-muted-foreground">Commute & travel</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 mb-4">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-foreground">Diet</h3>
              <p className="text-sm text-muted-foreground">Food consumption</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="glass-card border-none shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-emerald-300" />
            <CardContent className="p-8 sm:p-10">
              <h2 className="text-2xl font-display font-bold mb-6">Calculate Footprint</h2>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="travelDistance"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Car className="w-4 h-4 text-primary" /> Daily Travel (km)
                          </FormLabel>
                          <FormControl>
                            <Input type="number" step="0.1" className="bg-secondary/50 border-transparent focus-visible:ring-primary focus-visible:border-primary transition-all" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="transportType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Transport Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-secondary/50 border-transparent">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="car">Car (Gasoline)</SelectItem>
                              <SelectItem value="public_transport">Public Transport</SelectItem>
                              <SelectItem value="bike">Bike / Walk</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="electricityConsumption"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-amber-500" /> Monthly Electricity (kWh)
                        </FormLabel>
                        <FormControl>
                          <Input type="number" step="0.1" className="bg-secondary/50 border-transparent focus-visible:ring-primary focus-visible:border-primary transition-all" {...field} />
                        </FormControl>
                        <FormDescription>Check your latest utility bill.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="dietType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Utensils className="w-4 h-4 text-green-500" /> Diet Type
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-secondary/50 border-transparent">
                                <SelectValue placeholder="Select diet" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="non_vegetarian">Meat Eater</SelectItem>
                              <SelectItem value="vegetarian">Vegetarian</SelectItem>
                              <SelectItem value="vegan">Vegan</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="wasteGeneration"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Trash2 className="w-4 h-4 text-orange-500" /> Weekly Waste (kg)
                          </FormLabel>
                          <FormControl>
                            <Input type="number" step="0.1" className="bg-secondary/50 border-transparent focus-visible:ring-primary focus-visible:border-primary transition-all" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={createEmission.isPending}
                    className="w-full h-14 text-lg font-bold rounded-xl shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    {createEmission.isPending ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Calculating...</>
                    ) : (
                      <><LeafyGreen className="mr-2 h-5 w-5" /> Calculate Impact <ArrowRight className="ml-2 h-5 w-5" /></>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </Layout>
  );
}
