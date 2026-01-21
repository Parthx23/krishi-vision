import { TrendingUp, Sprout, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_MANDI_DATA } from "@/lib/mockData";
import { motion } from "framer-motion";

export function MandiWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-amber-50 to-white">
        <CardHeader className="pb-2 border-b border-amber-100 bg-amber-50/50">
          <CardTitle className="flex items-center gap-2 text-amber-800 font-medium text-lg">
            <DollarSign className="w-5 h-5" />
            Mandi Prices
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Sprout className="w-4 h-4" />
              {MOCK_MANDI_DATA.commodity}
            </div>
            <span className="text-xs text-muted-foreground">
              Updated: {MOCK_MANDI_DATA.last_updated}
            </span>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <div className="text-3xl font-bold text-slate-800">
                ₹{MOCK_MANDI_DATA.price.toLocaleString()}
                <span className="text-base font-normal text-muted-foreground ml-1">/quintal</span>
              </div>
              <div className="text-sm text-slate-500 mt-1">
                {MOCK_MANDI_DATA.market}
              </div>
            </div>

            <div className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-bold">Rising</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
