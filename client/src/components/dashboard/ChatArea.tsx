import { useState, useEffect } from "react";
import { User, Bot, Loader2, CheckCircle2, ArrowRight, MapPin, Sprout, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CROP_LIST, STEPS, AI_RESPONSE } from "@/lib/mockData";
import { WeatherWidget } from "./WeatherWidget";
import { MandiWidget } from "./MandiWidget";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ChatArea() {
  const [location, setLocation] = useState("Indore, MP");
  const [crop, setCrop] = useState("Soybean");
  const [query, setQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [currentStep, setCurrentStep] = useState(0);
  const [showWeather, setShowWeather] = useState(false);
  const [showMandi, setShowMandi] = useState(false);
  const [showFinalAdvice, setShowFinalAdvice] = useState(false);

  const startAnalysis = () => {
    setIsProcessing(true);
    setCurrentStep(1);
    setShowWeather(false);
    setShowMandi(false);
    setShowFinalAdvice(false);

    const timers = [
      setTimeout(() => setCurrentStep(2), 1500),
      setTimeout(() => { setShowWeather(true); setCurrentStep(3); }, 3000),
      setTimeout(() => { setShowMandi(true); setCurrentStep(4); }, 5000),
      setTimeout(() => { setShowFinalAdvice(true); setIsProcessing(false); }, 7500),
    ];
    return timers;
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto pb-20">
      {/* Dynamic Input Controls */}
      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50/50 border-b">
           <div className="space-y-1.5">
             <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
               <MapPin className="w-3 h-3" /> Location
             </label>
             <Input 
                value={location} 
                onChange={(e) => setLocation(e.target.value)}
                className="bg-white border-slate-200 focus:ring-primary"
                placeholder="Enter Location"
             />
           </div>
           <div className="space-y-1.5">
             <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
               <Sprout className="w-3 h-3" /> Select Crop
             </label>
             <Select value={crop} onValueChange={setCrop}>
               <SelectTrigger className="bg-white border-slate-200">
                 <SelectValue placeholder="Select Crop" />
               </SelectTrigger>
               <SelectContent>
                 {CROP_LIST.map(c => (
                   <SelectItem key={c} value={c}>{c}</SelectItem>
                 ))}
               </SelectContent>
             </Select>
           </div>
        </div>
        <div className="p-4 flex gap-2">
          <Input 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pest infection, planning pesticide spray today..."
            className="flex-1 bg-slate-50/50 border-none h-12 text-lg font-hindi"
          />
          <button 
            onClick={startAnalysis}
            disabled={isProcessing}
            className="bg-primary text-white px-6 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform disabled:opacity-50"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </Card>

      {/* AI Processing Chain */}
      <AnimatePresence>
        {currentStep > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-widest pl-4">
              AI Reasoning Engine (Gemini)
              <div className="h-px bg-slate-200 flex-1" />
            </div>

            <div className="space-y-3 pl-4 border-l-2 border-slate-100 ml-5">
              {STEPS.map((step) => {
                const isPast = currentStep > step.id;
                if (step.id > currentStep) return null;

                return (
                  <motion.div 
                    key={step.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-start gap-3"
                  >
                    <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                      isPast ? "bg-green-500 text-white" : "bg-blue-500 animate-pulse"
                    }`}>
                      {isPast ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className={`text-sm ${isPast ? "text-slate-600" : "text-blue-600 font-medium"}`}>
                        {step.label.replace('Indore', location).replace('Soybean', crop)}
                      </span>
                      {step.function && (
                        <code className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded font-mono w-fit">
                          {step.function.replace('Indore', location).replace('Soybean', crop)}
                        </code>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Widget Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {showWeather && <WeatherWidget />}
        {showMandi && <MandiWidget />}
      </div>

      {/* Final Advice */}
      <AnimatePresence>
        {showFinalAdvice && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -top-3 left-6 z-10">
              <Badge className="bg-primary hover:bg-primary text-primary-foreground border-primary-foreground/20 shadow-lg">
                <Bot className="w-3 h-3 mr-1" /> Krishi-Vision Advice
              </Badge>
            </div>
            <Card className="border-2 border-primary/20 shadow-lg bg-white overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              <CardContent className="pt-8 pb-6 px-6">
                <p className="text-xl md:text-2xl font-hindi font-medium leading-relaxed text-slate-800 mb-4">
                  "{AI_RESPONSE.hindi.replace('Indore', location).replace('soybean', crop.toLowerCase())}"
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-400 italic border-t pt-4 mt-4">
                  <ArrowRight className="w-4 h-4" />
                  Translation: {AI_RESPONSE.english_translation.replace('Indore', location).replace('Soybean', crop)}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {!showFinalAdvice && currentStep > 0 && (
         <div className="flex justify-center">
           <Loader2 className="w-6 h-6 animate-spin text-slate-300" />
         </div>
      )}
    </div>
  );
}
