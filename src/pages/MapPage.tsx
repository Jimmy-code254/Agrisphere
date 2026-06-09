import { useState } from "react";
import { Layers, MapPin, ZoomIn, ZoomOut, Filter, Info } from "lucide-react";
import { Card } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

export default function MapPage() {
  const [activeLayer, setActiveLayer] = useState("NDVI");

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Interactive Farm Map</h1>
          <p className="text-slate-500 mt-1">GIS capabilities with soil zoning, crop layers, and NDVI visualization.</p>
        </div>
      </div>

      <Card className="flex-1 relative overflow-hidden flex flex-col border-slate-200">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-[#e5e3df]">
            {/* A realistic-looking satellite/map mock */}
            <div 
              className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1563514906950-ee71926b4844?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center"
              style={{ filter: activeLayer === 'NDVI' ? 'hue-rotate(90deg) saturate(200%) contrast(120%)' : 'none' }}
            >
              {/* Overlay for NDVI simulation */}
              {activeLayer === 'NDVI' && (
                <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 via-yellow-500/20 to-emerald-500/40 mix-blend-multiply"></div>
              )}
            </div>

            {/* Simulated Field Boundaries */}
            <div className="absolute inset-0 flex items-center justify-center p-20">
               <svg width="100%" height="100%" viewBox="0 0 800 600" className="drop-shadow-lg overflow-visible">
                  {/* Field 1 */}
                  <polygon 
                    points="200,100 400,150 350,300 150,250" 
                    fill={activeLayer === 'Soil' ? "rgba(139, 69, 19, 0.4)" : "rgba(16, 185, 129, 0.2)"} 
                    stroke="rgba(255,255,255,0.8)" 
                    strokeWidth="3" 
                    strokeDasharray="5,5"
                    className="hover:fill-white/30 transition-colors cursor-pointer"
                  />
                  {/* Field 2 */}
                  <polygon 
                    points="420,160 700,200 650,450 400,350" 
                    fill={activeLayer === 'Water' ? "rgba(59, 130, 246, 0.4)" : "rgba(16, 185, 129, 0.3)"} 
                    stroke="rgba(255,255,255,0.8)" 
                    strokeWidth="3"
                    className="hover:fill-white/30 transition-colors cursor-pointer" 
                  />
               </svg>
            </div>

            {/* Markers */}
            <div className="absolute top-1/4 left-1/3 flex flex-col items-center">
              <div className="bg-white px-2 py-1 rounded shadow-md text-xs font-bold text-slate-800 mb-1">Sector 1 (Maize)</div>
              <MapPin className="text-red-500 h-8 w-8 drop-shadow-md -translate-y-2" />
            </div>
            <div className="absolute top-1/2 right-1/3 flex flex-col items-center">
              <div className="bg-white px-2 py-1 rounded shadow-md text-xs font-bold text-slate-800 mb-1">Sector 2 (Avocado)</div>
              <MapPin className="text-blue-500 h-8 w-8 drop-shadow-md -translate-y-2" />
            </div>
        </div>

        {/* Floating Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
            <Button size="icon" variant="secondary" className="rounded-full shadow-lg h-10 w-10 bg-white/90 backdrop-blur">
              <Layers className="h-5 w-5 text-slate-700" />
            </Button>
            <div className="bg-white/90 backdrop-blur p-2 rounded-xl shadow-lg flex flex-col gap-1 mt-2">
              {['Satellite', 'NDVI', 'Soil', 'Water', 'Yield'].map(layer => (
                <button 
                  key={layer}
                  onClick={() => setActiveLayer(layer)}
                  className={`text-xs text-left px-3 py-2 rounded-lg font-medium transition-colors ${activeLayer === layer ? 'bg-emerald-500 text-white' : 'hover:bg-slate-100 text-slate-600'}`}
                >
                  {layer}
                </button>
              ))}
            </div>
        </div>

        <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <Button size="icon" variant="secondary" className="rounded-xl shadow-lg h-10 w-10 bg-white/90 backdrop-blur">
              <ZoomIn className="h-5 w-5 text-slate-700" />
            </Button>
            <Button size="icon" variant="secondary" className="rounded-xl shadow-lg h-10 w-10 bg-white/90 backdrop-blur">
              <ZoomOut className="h-5 w-5 text-slate-700" />
            </Button>
        </div>

        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-xl shadow-lg p-4 max-w-sm">
          <div className="flex items-center gap-2 mb-2">
             <Info className="h-4 w-4 text-emerald-600" />
             <h3 className="font-bold text-slate-800 text-sm">Active Layer: {activeLayer}</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {activeLayer === 'NDVI' && "Normalized Difference Vegetation Index showing live plant health. High values (green) indicate healthy, dense vegetation."}
            {activeLayer === 'Satellite' && "Standard high-resolution optical imagery updated every 5 days via Sentinel-2."}
            {activeLayer === 'Soil' && "Soil composition and zoning map identifying nutrient-deficient areas requiring fertilizer application."}
            {activeLayer === 'Water' && "Topographical water accumulation and soil moisture index."}
            {activeLayer === 'Yield' && "Historical yield heatmaps overlaying current crop estimations."}
          </p>
        </div>
      </Card>
    </div>
  );
}
