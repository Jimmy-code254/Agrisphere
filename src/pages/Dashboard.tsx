import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/Card";
import { Sprout, CloudRain, TrendingUp, AlertTriangle } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useSettings } from "../contexts/SettingsContext";

const performanceData = [
  { name: "Jan", yield: 4000, revenue: 2400 },
  { name: "Feb", yield: 3000, revenue: 1398 },
  { name: "Mar", yield: 2000, revenue: 9800 },
  { name: "Apr", yield: 2780, revenue: 3908 },
  { name: "May", yield: 1890, revenue: 4800 },
  { name: "Jun", yield: 2390, revenue: 3800 },
  { name: "Jul", yield: 3490, revenue: 4300 },
];

export default function Dashboard() {
  const { theme, t } = useSettings();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-default">{t("dashboard.totalYield" as any)}</CardTitle>
            <div className="h-8 w-8 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center">
              <Sprout className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">45,231 kg</div>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" /> +20.1% {t("dashboard.fromLastSeason" as any)}
            </p>
          </CardContent>
        </Card>
        
        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-default">{t("dashboard.soilMoisture" as any)}</CardTitle>
            <div className="h-8 w-8 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
              <CloudRain className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">42%</div>
            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium flex items-center mt-1">
              {t("dashboard.optimalRange" as any)} (40-60%)
            </p>
          </CardContent>
        </Card>
        
        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-default">{t("dashboard.healthAlerts" as any)}</CardTitle>
            <div className="h-8 w-8 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">2 {t("dashboard.actions" as any)}</div>
            <p className="text-xs text-orange-600 dark:text-orange-400 font-medium flex items-center mt-1">
              {t("dashboard.fieldCondition" as any)}
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-default">{t("dashboard.revenueEst" as any)}</CardTitle>
            <div className="h-8 w-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">$12,450</div>
            <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" /> +15% {t("dashboard.vsMarketAvg" as any)}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <CardHeader>
            <CardTitle className="dark:text-slate-100">{t("dashboard.yieldVsMarket" as any)}</CardTitle>
            <CardDescription className="dark:text-slate-400">{t("dashboard.predictedOutputs" as any)}</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke={theme === 'dark' ? '#475569' : '#94a3b8'} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke={theme === 'dark' ? '#475569' : '#94a3b8'} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    contentStyle={{ 
                        borderRadius: '8px', 
                        border: theme === 'dark' ? '1px solid #1e293b' : '1px solid #e2e8f0', 
                        backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                        color: theme === 'dark' ? '#f8fafc' : '#000000',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                    }}
                  />
                  <Area type="monotone" dataKey="yield" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorYield)" />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 overflow-hidden flex flex-col border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <CardHeader>
            <CardTitle className="dark:text-slate-100">{t("dashboard.farmSectorsStatus" as any)}</CardTitle>
            <CardDescription className="dark:text-slate-400">{t("dashboard.liveTelemetry" as any)}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-0">
            {/* Mock map visualization */}
            <div className="flex-1 relative min-h-[250px] bg-slate-100 overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596328546171-77e37b5fec13?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-50"></div>
               <div className="absolute inset-0 p-4">
                  <div className="h-full w-full border-2 border-emerald-500/50 bg-emerald-500/10 rounded-lg relative overflow-hidden backdrop-blur-[2px]">
                    {/* Zones */}
                    <div className="absolute top-4 left-4 w-24 h-24 bg-red-500/20 border border-red-500/50 rounded flex items-center justify-center cursor-pointer hover:bg-red-500/30 transition-colors">
                      <span className="text-xs font-bold text-red-700 bg-white/80 px-1 rounded">{t("dashboard.zoneADry" as any)}</span>
                    </div>
                    <div className="absolute bottom-10 right-10 w-32 h-32 bg-emerald-500/20 border border-emerald-500/50 rounded flex items-center justify-center cursor-pointer hover:bg-emerald-500/30 transition-colors">
                      <span className="text-xs font-bold text-emerald-800 bg-white/80 px-1 rounded">{t("dashboard.zoneBOptimal" as any)}</span>
                    </div>
                  </div>
               </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
