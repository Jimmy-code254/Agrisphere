import { Search, MapPin, Star, Filter, ShoppingBag } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

const products = [
  {
    id: 1,
    name: "Premium Hass Avocados (Export Grade)",
    supplier: "Highland Co-op",
    location: "Nairobi, Kenya",
    price: "$2.40/kg",
    rating: 4.9,
    minOrder: "500 kg",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=400&auto=format&fit=crop",
    tags: ["Organic", "Export-Ready"]
  },
  {
    id: 2,
    name: "NK 6240 Maize Seeds",
    supplier: "Syngenta Agri",
    location: "Global",
    price: "$35.00/bag",
    rating: 4.8,
    minOrder: "10 bags",
    image: "https://images.unsplash.com/photo-1601648764658-cf37e8c89b70?q=80&w=400&auto=format&fit=crop",
    tags: ["Drought-Tolerant"]
  },
  {
    id: 3,
    name: "YaraMila NPK 15-15-15",
    supplier: "AgroSolutions Inc",
    location: "Lagos, Nigeria",
    price: "$42.00/50kg",
    rating: 4.7,
    minOrder: "50 bags",
    image: "https://images.unsplash.com/photo-1615811361523-6cb03dcb5c6e?q=80&w=400&auto=format&fit=crop",
    tags: ["Fertilizer", "Verified"]
  },
  {
    id: 4,
    name: "Used John Deere 5075E Tractor",
    supplier: "FarmMachinery Direct",
    location: "Johannesburg, SA",
    price: "$24,500",
    rating: 4.9,
    minOrder: "1 unit",
    image: "https://images.unsplash.com/photo-1627907228175-2bfdeaa5ce8a?q=80&w=400&auto=format&fit=crop",
    tags: ["1200 Hours", "Inspected"]
  }
];

export default function Marketplace() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">B2B Agricultural Marketplace</h1>
          <p className="text-slate-500 mt-1">Connect with verified buyers, suppliers, and exporters.</p>
        </div>
        <Button>
          <ShoppingBag className="h-4 w-4 mr-2" />
          Sell Product
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search seeds, fertilizers, machinery, or buyers..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
        <Button variant="outline" className="shrink-0">
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden flex flex-col group">
            <div className="h-48 overflow-hidden relative">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute top-2 left-2 flex flex-col gap-1">
                {product.tags.map(tag => (
                   <span key={tag} className="bg-white/90 backdrop-blur text-slate-800 text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                     {tag}
                   </span>
                ))}
              </div>
            </div>
            <CardContent className="p-4 flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-bold text-slate-900">{product.price}</span>
                <div className="flex items-center text-amber-500 text-sm font-medium">
                  <Star className="h-3 w-3 fill-current mr-1" />
                  {product.rating}
                </div>
              </div>
              <h3 className="font-semibold text-slate-800 leading-tight mb-1 line-clamp-2">{product.name}</h3>
              <p className="text-sm text-slate-500">{product.supplier}</p>
              
              <div className="flex items-center text-xs text-slate-400 mt-4">
                <MapPin className="h-3 w-3 mr-1" />
                {product.location}
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 border-t border-slate-100 bg-slate-50 mt-auto flex justify-between items-center">
               <span className="text-xs font-medium text-slate-500">Min: {product.minOrder}</span>
               <Button size="sm" variant="outline" className="h-8">Contact</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
