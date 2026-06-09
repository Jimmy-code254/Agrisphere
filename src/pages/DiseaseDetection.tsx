import { useState } from "react";
import { Upload, AlertCircle, CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

export default function DiseaseDetection() {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<null | any>(null);

  const simulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setResult({
        disease: "Maize Lethal Necrosis (MLN)",
        confidence: 94.2,
        severity: "High",
        symptoms: ["Chlorotic mottling", "Leaf necrosis", "Stunted growth"],
        recommendations: [
          "Immediately uproot and burn infected plants.",
          "Practice crop rotation with non-cereal crops.",
          "Use certified disease-free maize seeds for the next season."
        ]
      });
    }, 2500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">AI Disease Detection</h1>
          <p className="text-slate-500 mt-1">Upload images of affected plants for instant analysis.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-dashed border-2 border-slate-200">
          <CardContent className="p-10 flex flex-col items-center justify-center text-center min-h-[400px]">
            {!isScanning && !result ? (
              <>
                <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                  <Upload className="h-8 w-8 text-slate-500" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Upload Plant Image</h3>
                <p className="text-sm text-slate-500 mb-6 max-w-xs">
                  Drag and drop a clear photo of the affected leaf, stem, or fruit.
                </p>
                <div className="flex gap-4">
                   <Button variant="outline">Browse Files</Button>
                   <Button onClick={simulateScan}>Use Camera</Button>
                </div>
              </>
            ) : isScanning ? (
              <>
                <div className="h-24 w-24 relative mb-6">
                  <div className="absolute inset-0 border-4 border-slate-200 rounded-lg"></div>
                  <div className="absolute inset-x-0 top-0 h-1 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
                  <img src="https://images.unsplash.com/photo-1599940777977-160fa86d1796?q=80&w=400&auto=format&fit=crop" alt="Scanning" className="w-full h-full object-cover rounded-lg opacity-50" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Analyzing Image...</h3>
                <p className="text-sm text-slate-500 flex items-center">
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Running against 50,000+ disease signatures
                </p>
              </>
            ) : (
                <>
                  <img src="https://images.unsplash.com/photo-1599940777977-160fa86d1796?q=80&w=400&auto=format&fit=crop" alt="Analyzed" className="w-full h-64 object-cover rounded-lg mb-6 shadow-sm" />
                  <Button variant="outline" onClick={() => setResult(null)} className="w-full">
                    Scan Another Image
                  </Button>
                </>
            )}
          </CardContent>
        </Card>

        {result ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-red-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl flex items-center text-slate-900">
                    <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                    {result.disease}
                  </CardTitle>
                  <span className="px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-full">
                    {result.severity} Severity
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-100 mb-6">
                  <span className="text-sm font-medium text-slate-600">AI Confidence Score</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: `${result.confidence}%` }}></div>
                    </div>
                    <span className="text-sm font-bold text-slate-900">{result.confidence}%</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Detected Symptoms:</h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {result.symptoms.map((sym: string, i: number) => (
                        <li key={i} className="flex items-center text-sm text-slate-600">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-2" />
                          {sym}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Action Plan:</h4>
                    <ul className="space-y-3">
                      {result.recommendations.map((rec: string, i: number) => (
                        <li key={i} className="flex text-sm text-slate-700 bg-emerald-50/50 p-3 rounded-lg border border-emerald-100/50">
                          <span className="flex-shrink-0 h-6 w-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold mr-3">{i+1}</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <Button className="w-full mt-6 bg-slate-900 hover:bg-slate-800">
                  Generate Full Report
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="bg-slate-50 border-dashed border-slate-200 flex flex-col items-center justify-center text-center p-10 min-h-[400px]">
            <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
              <AlertCircle className="h-6 w-6 text-slate-300" />
            </div>
            <h3 className="text-lg font-medium text-slate-400">Analysis Results</h3>
            <p className="text-sm text-slate-400 mt-2 max-w-xs">Scan an image to see disease identification, confidence scores, and treatment plans.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
