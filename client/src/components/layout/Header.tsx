import { Leaf } from "lucide-react";
import logoUrl from "@assets/generated_images/minimalist_leaf_and_tech_node_logo_for_agriculture_ai.png";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="Krishi-Vision Logo" className="h-8 w-8 object-contain" />
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-none tracking-tight text-primary">Krishi-Vision AI</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Smart Farming Assistant</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            System Active
          </div>
        </div>
      </div>
    </header>
  );
}
