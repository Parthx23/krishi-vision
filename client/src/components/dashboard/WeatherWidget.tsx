import { CloudRain, Droplets, MapPin, Thermometer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_WEATHER_DATA } from "@/lib/mockData";
import { motion } from "framer-motion";

export function WeatherWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden border-none shadow-md bg-gradient-to-br from-blue-50 to-white">
        <CardHeader className="pb-2 border-b border-blue-100 bg-blue-50/50">
          <CardTitle className="flex items-center gap-2 text-blue-800 font-medium text-lg">
            <CloudRain className="w-5 h-5" />
            Weather Forecast
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4" />
              {MOCK_WEATHER_DATA.location}
            </div>
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full uppercase">
              Alert
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-slate-800">{MOCK_WEATHER_DATA.temp}</span>
              <span className="text-sm font-medium text-red-600 flex items-center gap-1">
                 {MOCK_WEATHER_DATA.forecast}
              </span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-slate-500">
                  <Droplets className="w-4 h-4" /> Rain
                </div>
                <span className="font-semibold text-slate-700">{MOCK_WEATHER_DATA.precipitation_prob}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-slate-500">
                  <Thermometer className="w-4 h-4" /> Humidity
                </div>
                <span className="font-semibold text-slate-700">{MOCK_WEATHER_DATA.humidity}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
