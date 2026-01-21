import { Header } from "@/components/layout/Header";
import { ChatArea } from "@/components/dashboard/ChatArea";
import { SchemeSummarizer } from "@/components/dashboard/SchemeSummarizer";
import { VoiceAssistant } from "@/components/dashboard/VoiceAssistant";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BrainCircuit, FileSearch } from "lucide-react";
import bgPattern from "@assets/generated_images/subtle_topographical_map_pattern_in_light_sage_green.png";

export default function Home() {
  const handleVoiceQuery = (query: string) => {
    // In a real app, this would trigger the analysis with the query
    console.log("Voice query received:", query);
  };

  return (
    <div className="min-h-screen bg-background relative font-sans">
      <div 
        className="fixed inset-0 z-0 opacity-40 pointer-events-none"
        style={{ 
          backgroundImage: `url(${bgPattern})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <Header />
      <VoiceAssistant onComplete={handleVoiceQuery} />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="mb-8 text-center max-w-lg mx-auto">
          <h1 className="text-3xl font-bold mb-2 text-slate-900">Krishi-Vision Intelligence</h1>
          <p className="text-muted-foreground">
            Empowering farmers with real-time advice and simplified information.
          </p>
        </div>

        <Tabs defaultValue="advisory" className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-8">
            <TabsList className="bg-white/50 backdrop-blur-sm border p-1 rounded-full h-12 shadow-sm">
              <TabsTrigger value="advisory" className="rounded-full px-6 flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                <BrainCircuit className="w-4 h-4" />
                Agri-Advisory
              </TabsTrigger>
              <TabsTrigger value="schemes" className="rounded-full px-6 flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                <FileSearch className="w-4 h-4" />
                Scheme Summarizer
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="advisory" className="mt-0">
             <ChatArea />
          </TabsContent>

          <TabsContent value="schemes" className="mt-0 max-w-2xl mx-auto">
             <SchemeSummarizer />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
