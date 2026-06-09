import { useState } from "react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, LineChart, Line, CartesianGrid } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { TrendingUp, TrendingDown, DollarSign, FileText, Loader2, Bot } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const trendData = [
  { month: 'Jan', yield: 45, expenses: 4200, price: 1120 },
  { month: 'Feb', yield: 52, expenses: 4100, price: 1150 },
  { month: 'Mar', yield: 38, expenses: 4800, price: 1200 },
  { month: 'Apr', yield: 65, expenses: 5100, price: 1180 },
  { month: 'May', yield: 85, expenses: 5400, price: 1100 },
  { month: 'Jun', yield: 95, expenses: 5800, price: 1050 },
  { month: 'Jul', yield: 110, expenses: 6000, price: 1000 },
  { month: 'Aug', yield: 105, expenses: 5900, price: 1020 },
  { month: 'Sep', yield: 90, expenses: 5500, price: 1080 },
  { month: 'Oct', yield: 75, expenses: 5100, price: 1150 },
  { month: 'Nov', yield: 60, expenses: 4600, price: 1250 },
  { month: 'Dec', yield: 50, expenses: 4300, price: 1300 },
];

const revenueData = [
  { name: "Q1", projected: 4000, actual: 4400 },
  { name: "Q2", projected: 5000, actual: 4800 },
  { name: "Q3", projected: 6500, actual: 7200 },
  { name: "Q4", projected: 8000, actual: 9100 },
];

const cropDistribution = [
  { name: 'Maize', value: 400 },
  { name: 'Avocado', value: 300 },
  { name: 'Tomatoes', value: 300 },
  { name: 'Beans', value: 200 },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

export default function Analytics() {
  const [report, setReport] = useState<string | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  const generateReport = async () => {
    setIsGeneratingReport(true);
    setReport(null);

    const prompt = `Please generate a comprehensive, textual 'Agricultural Performance Report' based on the following current farm data:
Revenue Data: ${JSON.stringify(revenueData)}
Crop Distribution (Metric Tons): ${JSON.stringify(cropDistribution)}
Additional Metrics:
- Gross Revenue: $124,500 (+14.5% YoY)
- Operating Expenses: $62,200 (+5.2% YoY)
- Predictive Yield Score: 92/100 (High Probability Target)
- Disease Risk Level: Low (-12% vs Regional Avg)

Provide the report formatted in Markdown with clear sections, bullet points, and actionable executive insights. Keep it professional, data-driven, and highlight key trends or recommendations based on this specific data.`;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [{ role: 'user', content: prompt }] })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Failed to generate report.");
      }

      setReport(data.response);
    } catch (error: any) {
      setReport(`⚠️ **Generation Failed**: ${error.message}\n\nPlease try again later.`);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Executive Analytics</h1>
          <p className="text-slate-500 mt-1">AI-powered insights, predictive models, and financial overviews.</p>
        </div>
        <Button onClick={generateReport} disabled={isGeneratingReport} className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm">
          {isGeneratingReport ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <FileText className="h-4 w-4 mr-2" />}
          {isGeneratingReport ? 'Generating Report...' : 'Generate AI Report'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-slate-500">Gross Revenue</div>
              <div className="h-8 w-8 bg-emerald-100 rounded-full flex items-center justify-center">
                <DollarSign className="h-4 w-4 text-emerald-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">$124,500</div>
            <div className="flex items-center text-sm mt-2 text-emerald-600 font-medium">
              <TrendingUp className="h-4 w-4 mr-1" /> +14.5% (YoY)
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-slate-500">Operating Expenses</div>
              <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
                <DollarSign className="h-4 w-4 text-red-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">$62,200</div>
            <div className="flex items-center text-sm mt-2 text-red-600 font-medium">
              <TrendingUp className="h-4 w-4 mr-1" /> +5.2% (YoY)
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-slate-500">Predictive Yield Score</div>
              <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">92/100</div>
            <div className="flex items-center text-sm mt-2 text-emerald-600 font-medium">
              High Probability Target
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-slate-500">Disease Risk Level</div>
              <div className="h-8 w-8 bg-amber-100 rounded-full flex items-center justify-center">
                <TrendingDown className="h-4 w-4 text-amber-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">Low</div>
            <div className="flex items-center text-sm mt-2 text-emerald-600 font-medium">
              -12% vs Regional Avg
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>12-Month Performance Trends</CardTitle>
          <CardDescription>Fluctuations in yield (Metric Tons), operating expenses ($), and market prices ($/Ton)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="#10b981" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}T`} />
                <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="yield" name="Yield (Tons)" stroke="#10b981" strokeWidth={3} activeDot={{ r: 6 }} />
                <Line yAxisId="right" type="monotone" dataKey="expenses" name="Expenses ($)" stroke="#ef4444" strokeWidth={2} />
                <Line yAxisId="right" type="monotone" dataKey="price" name="Market Price ($/Ton)" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Analytics</CardTitle>
            <CardDescription>Projected vs Actual Revenue Generation (Q1-Q4)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend />
                  <Bar dataKey="projected" fill="#cbd5e1" radius={[4, 4, 0, 0]} name="Projected" />
                  <Bar dataKey="actual" fill="#10b981" radius={[4, 4, 0, 0]} name="Actual" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Crop Distribution Volume</CardTitle>
            <CardDescription>Total harvest distribution by weight (Metric Tons)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cropDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {cropDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Generated Report Section */}
      {(report || isGeneratingReport) && (
        <Card className="border-emerald-100 dark:border-emerald-900/30 overflow-hidden shadow-sm">
          <CardHeader className="bg-emerald-50/50 dark:bg-emerald-900/10 border-b border-emerald-100 dark:border-emerald-900/30 pb-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-emerald-100 dark:bg-emerald-900 rounded-xl flex items-center justify-center shrink-0">
                <Bot className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  Agricultural Performance Report
                  <span className="bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 text-[10px] px-2 py-0.5 rounded-full font-bold">GEMINI AI</span>
                </CardTitle>
                <CardDescription>Comprehensive executive summary based on current data.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 md:p-8 bg-white dark:bg-slate-900">
            {isGeneratingReport && !report ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                <Loader2 className="h-8 w-8 text-emerald-500 animate-spin mb-4" />
                <p>Analyzing farm data and drafting your comprehensive report...</p>
              </div>
            ) : (
              <div className="prose prose-slate prose-emerald dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-emerald-600">
                <Markdown remarkPlugins={[remarkGfm]}>{report}</Markdown>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
