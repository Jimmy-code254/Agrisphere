import { Card, CardContent } from "@/src/components/ui/Card";
import { Truck, Package, ShieldCheck, MapPin } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

export default function SupplyChain() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Supply Chain & Traceability</h1>
          <p className="text-slate-500 mt-1">Track produce from farm to destination with QR integrations.</p>
        </div>
        <Button>
          <Package className="h-4 w-4 mr-2" />
          Create Shipment
        </Button>
      </div>
      
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
             <div>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded uppercase mr-3">In Transit</span>
                <span className="font-bold text-lg text-slate-800">Shipment #TRK-8921-AF</span>
             </div>
             <div className="text-right">
                <p className="text-sm text-slate-500">Destination</p>
                <p className="font-bold text-slate-900">Mombasa Port (Export)</p>
             </div>
          </div>
          
          <div className="relative">
             <div className="absolute top-5 left-8 right-8 h-1 bg-slate-100 rounded">
                <div className="absolute top-0 left-0 h-full bg-emerald-500 rounded" style={{width: '60%'}}></div>
             </div>
             
             <div className="relative z-10 flex justify-between">
                <div className="flex flex-col items-center gap-2">
                   <div className="h-10 w-10 bg-emerald-500 rounded-full flex items-center justify-center text-white ring-4 ring-white shadow-sm">
                      <Package className="h-5 w-5" />
                   </div>
                   <div className="text-center">
                     <p className="font-bold text-slate-900 text-sm">Harvested</p>
                     <p className="text-xs text-slate-500">Oct 12, 08:00</p>
                   </div>
                </div>
                
                <div className="flex flex-col items-center gap-2">
                   <div className="h-10 w-10 bg-emerald-500 rounded-full flex items-center justify-center text-white ring-4 ring-white shadow-sm">
                      <ShieldCheck className="h-5 w-5" />
                   </div>
                   <div className="text-center">
                     <p className="font-bold text-slate-900 text-sm">QA Passed</p>
                     <p className="text-xs text-slate-500">Oct 12, 14:30</p>
                   </div>
                </div>
                
                <div className="flex flex-col items-center gap-2">
                   <div className="h-10 w-10 bg-emerald-500 rounded-full flex items-center justify-center text-white ring-4 ring-white shadow-sm">
                      <Truck className="h-5 w-5" />
                   </div>
                   <div className="text-center">
                     <p className="font-bold text-slate-900 text-sm">Dispatched</p>
                     <p className="text-xs text-slate-500">Today, 06:15</p>
                   </div>
                </div>
                
                <div className="flex flex-col items-center gap-2">
                   <div className="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 ring-4 ring-white shadow-sm">
                      <MapPin className="h-5 w-5" />
                   </div>
                   <div className="text-center">
                     <p className="font-bold text-slate-400 text-sm">Arrival (Est)</p>
                     <p className="text-xs text-slate-400">Tomorrow, 10:00</p>
                   </div>
                </div>
             </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-6">
         <Card className="bg-slate-50 border-dashed border-2">
            <CardContent className="p-10 flex flex-col items-center justify-center text-center h-full">
               <div className="h-40 w-40 bg-white p-2 rounded-xl shadow-sm border border-slate-200 mb-4 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg')] bg-cover bg-center opacity-80"></div>
               </div>
               <h3 className="font-bold text-slate-900 mb-1">Traceability QR Code</h3>
               <p className="text-sm text-slate-500 max-w-xs mb-4">Print and attach this to batch #8921 to allow end-consumers to trace origin, QA metrics, and carbon footprint.</p>
               <Button variant="outline">Print Label</Button>
            </CardContent>
         </Card>
         <Card>
            <CardContent className="p-6">
               <h3 className="font-bold text-slate-900 mb-4">Cold Chain Telemetry</h3>
               <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-lg">
                     <div>
                        <p className="text-sm font-medium text-slate-500">Container Temperature</p>
                        <p className="font-bold text-xl text-emerald-600">4.2Â°C</p>
                     </div>
                     <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded">Optimal</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-lg">
                     <div>
                        <p className="text-sm font-medium text-slate-500">Humidity Level</p>
                        <p className="font-bold text-xl text-slate-900">85%</p>
                     </div>
                     <span className="px-2 py-1 bg-slate-200 text-slate-700 text-xs font-bold rounded">Normal</span>
                  </div>
               </div>
            </CardContent>
         </Card>
      </div>
    </div>
  )
}
