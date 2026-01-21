import { Header } from "@/components/layout/Header";
import { ChatArea } from "@/components/dashboard/ChatArea";
import bgPattern from "@assets/generated_images/subtle_topographical_map_pattern_in_light_sage_green.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative font-sans">
      {/* Background Pattern */}
      <div 
        className="fixed inset-0 z-0 opacity-40 pointer-events-none"
        style={{ 
          backgroundImage: `url(${bgPattern})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="mb-8 text-center max-w-lg mx-auto">
          <h1 className="text-3xl font-bold mb-2 text-slate-900">Decision Support System</h1>
          <p className="text-muted-foreground">
            Analyzing real-time agricultural data to provide actionable insights for farmers.
          </p>
        </div>
        
        <ChatArea />
      </main>
    </div>
  );
}
