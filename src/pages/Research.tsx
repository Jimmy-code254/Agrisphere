import { FileText, Download, ExternalLink, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

export default function Research() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Research Center</h1>
          <p className="text-slate-500 mt-1">Access global agricultural datasets, yield studies, and climate reports.</p>
        </div>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filter Publications
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Latest Open Research</CardTitle>
          <CardDescription>Peer-reviewed studies and data models for precision agriculture.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="space-y-4">
              {[
                 { title: "2026 African Climate Resiliency Yield Study", org: "Global Agronomy Institute", format: "PDF (2.4 MB)", tags: ["Climate", "Yield Models"] },
                 { title: "Machine Learning Detection of Maize Leaf Disease", org: "Stanford AI Lab", format: "Dataset (1.2 GB)", tags: ["AI", "Disease Detection"] },
                 { title: "Soil Moisture Analysis via Satellite Imagery", org: "European Space Agency", format: "Interactive Map", tags: ["GIS", "Soil Data"] },
              ].map((paper, i) => (
                 <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-slate-200 rounded-lg hover:border-emerald-300 transition-colors bg-white">
                    <div className="flex items-start gap-4">
                       <div className="h-10 w-10 bg-indigo-50 rounded-lg flex items-center justify-center shrink-0">
                          <FileText className="h-5 w-5 text-indigo-600" />
                       </div>
                       <div>
                          <h4 className="font-bold text-slate-900">{paper.title}</h4>
                          <p className="text-sm text-slate-500 mt-1">{paper.org} • {paper.format}</p>
                          <div className="flex gap-2 mt-2">
                             {paper.tags.map(t => <span key={t} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase tracking-wider">{t}</span>)}
                          </div>
                       </div>
                    </div>
                    <div className="mt-4 sm:mt-0 flex gap-2">
                       <Button variant="outline" size="sm"><ExternalLink className="h-4 w-4 mr-1" /> View</Button>
                       <Button size="sm"><Download className="h-4 w-4 mr-1" /> Download</Button>
                    </div>
                 </div>
              ))}
           </div>
        </CardContent>
      </Card>
    </div>
  )
}
