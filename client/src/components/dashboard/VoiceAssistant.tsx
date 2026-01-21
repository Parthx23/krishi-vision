import { useState, useEffect } from "react";
import { Mic, MicOff, Volume2, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function VoiceAssistant({ onComplete }: { onComplete: (query: string) => void }) {
  const [isOpen, setIsOpen] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState<"idle" | "listening" | "processing">("idle");
  const [transcript, setTranscript] = useState("");

  const startListening = () => {
    setIsListening(true);
    setStatus("listening");
    setTranscript("");
    
    // MOCK VAPI INTEGRATION (Visual Representation)
    // In a full-stack app, we would initialize the Vapi SDK here
    // with your key: b5aaef3c-3486-4323-9355-8a6e52fe7c0a
    
    setTimeout(() => {
      setTranscript("Indore mein soybean ka bhav aur mausam bataiye...");
      setStatus("processing");
      
      // MOCK GEMINI INTEGRATION (Visual Representation)
      // Querying Gemini with GOOGLE_API_KEY...
      
      setTimeout(() => {
        setIsListening(false);
        setIsOpen(false);
        onComplete("Indore, Soybean, Weather, Mandi");
      }, 2000);
    }, 3000);
  };

  if (!isOpen) return (
    <button 
      onClick={() => setIsOpen(true)}
      className="fixed bottom-6 right-6 w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50"
    >
      <Mic className="w-8 h-8" />
    </button>
  );

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="fixed inset-x-4 bottom-6 md:inset-x-auto md:right-6 md:w-96 bg-white rounded-3xl shadow-2xl border-4 border-primary/20 z-50 overflow-hidden"
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Krishi-Vision Voice (Vapi)</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col items-center text-center space-y-6">
            <div className="relative">
              <AnimatePresence mode="wait">
                {status === "listening" ? (
                  <motion.div 
                    key="listening"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center"
                  >
                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center">
                      <Mic className="w-8 h-8" />
                    </div>
                  </motion.div>
                ) : status === "processing" ? (
                  <div className="w-24 h-24 flex items-center justify-center">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  </div>
                ) : (
                  <button 
                    onClick={startListening}
                    className="w-24 h-24 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <MicOff className="w-8 h-8" />
                  </button>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-hindi font-bold text-slate-800">
                {status === "idle" ? "Namaste! Main aapki kya madad kar sakta hoon?" : 
                 status === "listening" ? "Main sun raha hoon..." : "Gemini is analyzing..."}
              </h2>
              <p className="text-slate-500 text-sm italic">
                Powered by Vapi & Gemini AI
              </p>
            </div>

            {transcript && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-slate-50 p-4 rounded-2xl w-full italic text-slate-600 font-hindi text-lg border border-slate-100"
              >
                "{transcript}"
              </motion.div>
            )}

            {status === "idle" && (
              <button 
                onClick={startListening}
                className="w-full bg-primary text-white font-hindi py-3 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
              >
                <Volume2 className="w-5 h-5" />
                Tap to Speak
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
