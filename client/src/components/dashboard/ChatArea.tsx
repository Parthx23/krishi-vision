import { useState, useEffect } from "react";
import { User, Bot, Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_USER_CONTEXT, STEPS, AI_RESPONSE } from "@/lib/mockData";
import { WeatherWidget } from "./WeatherWidget";
import { MandiWidget } from "./MandiWidget";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function ChatArea() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showWeather, setShowWeather] = useState(false);
  const [showMandi, setShowMandi] = useState(false);
  const [showFinalAdvice, setShowFinalAdvice] = useState(false);

  useEffect(() => {
    // Simulate the sequence
    const timers = [
      setTimeout(() => setCurrentStep(1), 1000), // Start thinking
      setTimeout(() => { setCurrentStep(2); setShowWeather(true); }, 3000), // Show Weather
      setTimeout(() => { setCurrentStep(3); setShowMandi(true); }, 5500), // Show Mandi
      setTimeout(() => { setCurrentStep(4); setShowFinalAdvice(true); }, 8000), // Show Advice
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto pb-20">
      {/* User Message */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm"
      >
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
          <User className="w-5 h-5 text-slate-600" />
        </div>
        <div className="space-y-2">
          <div className="font-semibold text-sm text-slate-500 uppercase tracking-wider">Farmer Query</div>
          <div className="space-y-1 text-slate-800">
            <p><span className="font-medium">Location:</span> {MOCK_USER_CONTEXT.location}</p>
            <p><span className="font-medium">Crop:</span> {MOCK_USER_CONTEXT.crop}</p>
            <p><span className="font-medium">Problem:</span> {MOCK_USER_CONTEXT.problem}, {MOCK_USER_CONTEXT.intent}</p>
          </div>
        </div>
      </motion.div>

      {/* AI Processing Chain */}
      <AnimatePresence>
        {currentStep > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-widest pl-4">
              AI Reasoning Engine
              <div className="h-px bg-slate-200 flex-1" />
            </div>

            {/* Step 1: Logic */}
            <div className="space-y-3 pl-4 border-l-2 border-slate-100 ml-5">
              {STEPS.map((step) => {
                const isActive = currentStep === step.id;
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
                        {step.label}
                      </span>
                      {step.function && (
                        <code className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded font-mono w-fit">
                          {step.function}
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
                  "{AI_RESPONSE.hindi}"
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-400 italic border-t pt-4 mt-4">
                  <ArrowRight className="w-4 h-4" />
                  Translation: {AI_RESPONSE.english_translation}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading Indicator for ongoing step */}
      {!showFinalAdvice && currentStep > 0 && (
         <div className="flex justify-center">
           <Loader2 className="w-6 h-6 animate-spin text-slate-300" />
         </div>
      )}
    </div>
  );
}
