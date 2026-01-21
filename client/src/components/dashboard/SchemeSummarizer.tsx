import { useState } from "react";
import { FileText, Search, BookOpen, UserCheck, CreditCard, ExternalLink, HelpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SCHEME_SUMMARY } from "@/lib/mockData";
import { motion } from "framer-motion";

export function SchemeSummarizer() {
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const handleSummarize = () => {
    setIsSummarizing(true);
    setTimeout(() => {
      setIsSummarizing(false);
      setShowSummary(true);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <Card className="border-dashed border-2 bg-slate-50/50">
        <CardContent className="py-10 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-bold font-hindi">PM-Kisan PDF Uploaded</h3>
          <p className="text-sm text-muted-foreground mb-6">Government Scheme Document (50 Pages)</p>
          
          <button 
            onClick={handleSummarize}
            disabled={isSummarizing || showSummary}
            className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {isSummarizing ? (
              <>Summarizing Document...</>
            ) : showSummary ? (
              <>Document Summarized</>
            ) : (
              <><Search className="w-4 h-4" /> Analyze & Summarize</>
            )}
          </button>
        </CardContent>
      </Card>

      {showSummary && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="border-primary text-primary bg-primary/5">AI Summary Generated</Badge>
          </div>
          
          <Card className="border-none shadow-xl overflow-hidden">
            <CardHeader className="bg-primary text-white py-4">
              <CardTitle className="font-hindi text-xl flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                {SCHEME_SUMMARY.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Meaning */}
              <section className="space-y-3">
                <h4 className="font-hindi font-bold text-lg text-slate-800 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  योजना का मतलब:
                </h4>
                <ul className="list-disc list-inside space-y-2 font-hindi text-slate-600 pl-2">
                  {SCHEME_SUMMARY.hindi_content.meaning.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              {/* Eligibility */}
              <section className="space-y-3">
                <h4 className="font-hindi font-bold text-lg text-slate-800 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-primary" />
                  कौन आवेदन कर सकता है (Eligibility):
                </h4>
                <ul className="list-disc list-inside space-y-2 font-hindi text-slate-600 pl-2">
                  {SCHEME_SUMMARY.hindi_content.eligibility.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              {/* Steps */}
              <section className="bg-slate-50 p-4 rounded-xl space-y-3 border border-slate-100">
                <h4 className="font-hindi font-bold text-lg text-slate-800 flex items-center gap-2">
                  <ExternalLink className="w-5 h-5 text-primary" />
                  आवेदन कैसे करें (Step-by-step):
                </h4>
                <div className="space-y-3 pl-2">
                  {SCHEME_SUMMARY.hindi_content.application_steps.map((step, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="font-hindi text-slate-600">{step}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Help */}
              <div className="pt-4 border-t flex items-center gap-2 text-primary font-hindi font-bold">
                <HelpCircle className="w-5 h-5" />
                {SCHEME_SUMMARY.hindi_content.help}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
