import { CloudSun, Droplets, Wind, Sun, CloudRain } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/Card";

const forecast = [
  { day: "Mon", temp: "24Â°", icon: Sun, condition: "Sunny" },
  { day: "Tue", temp: "22Â°", icon: CloudSun, condition: "Partly Cloudy" },
  { day: "Wed", temp: "19Â°", icon: CloudRain, condition: "Rain" },
  { day: "Thu", temp: "20Â°", icon: CloudSun, condition: "Partly Cloudy" },
  { day: "Fri", temp: "25Â°", icon: Sun, condition: "Sunny" },
  { day: "Sat", temp: "26Â°", icon: Sun, condition: "Sunny" },
  { day: "Sun", temp: "24Â°", icon: CloudSun, condition: "Partly Cloudy" },
];

export default function Weather() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Weather Intelligence</h1>
          <p className="text-slate-500 mt-1">Localized micro-climate forecasting for your farm sectors.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-gradient-to-br from-blue-500 to-indigo-600 text-white overflow-hidden relative border-none">
          {/* Abstract weather background */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
          
          <CardContent className="p-8 relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-1">Nyeri County, Rift Valley</h2>
                <p className="text-blue-100 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-pulse"></span>
                  Live Micro-Climate Station Active
                </p>
              </div>
              <CloudSun className="h-16 w-16 text-white drop-shadow-md" />
            </div>

            <div className="mb-auto">
              <div className="text-8xl font-bold tracking-tighter drop-shadow-sm">24Â°<span className="text-4xl text-blue-200">C</span></div>
              <p className="text-2xl font-medium mt-2">Partly Cloudy</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-10 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
               <div className="flex flex-col gap-1">
                 <div className="flex items-center text-blue-100 text-sm"><Droplets className="h-4 w-4 mr-1" /> Humidity</div>
                 <div className="text-xl font-bold">68%</div>
               </div>
               <div className="flex flex-col gap-1">
                 <div className="flex items-center text-blue-100 text-sm"><Wind className="h-4 w-4 mr-1" />Wind</div>
                 <div className="text-xl font-bold">12 km/h</div>
               </div>
               <div className="flex flex-col gap-1">
                 <div className="flex items-center text-blue-100 text-sm"><CloudRain className="h-4 w-4 mr-1" />Precip</div>
                 <div className="text-xl font-bold">0%</div>
               </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card className="flex-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">7-Day Forecast</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {forecast.slice(0, 4).map((day, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="w-10 font-medium text-slate-700">{day.day}</span>
                    <day.icon className={`h-5 w-5 ${day.condition === 'Sunny' ? 'text-amber-500' : 'text-blue-400'}`} />
                    <span className="text-sm text-slate-500 w-24 text-right">{day.condition}</span>
                    <span className="font-bold text-slate-900">{day.temp}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-emerald-50 border-emerald-100">
             <CardContent className="p-4 flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                   <Sun className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                   <h4 className="font-semibold text-emerald-900 text-sm mb-1">AI Planting Recommendation</h4>
                   <p className="text-xs text-emerald-700">Conditions are optimal for planting Maize seeds within the next 48 hours. Soil moisture is at 68%.</p>
                </div>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
