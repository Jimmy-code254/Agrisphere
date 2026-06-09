import { Egg, Plus, Activity, Crosshair } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

export default function Livestock() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Livestock Management</h1>
          <p className="text-slate-500 mt-1">Track health, breeding schedules, and production metrics.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Animal
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: "Dairy Cattle", count: 45, icon: Egg, color: "blue" },
          { label: "Poultry", count: 1200, icon: Egg, color: "emerald" },
          { label: "Goats", count: 34, icon: Egg, color: "orange" },
          { label: "Health Alerts", count: 2, icon: Activity, color: "red" }
        ].map((stat, i) => (
           <Card key={i}>
             <CardContent className="p-6 flex items-center justify-between">
                <div>
                   <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
                   <p className="text-3xl font-bold text-slate-900">{stat.count}</p>
                </div>
                <div className={`p-3 rounded-xl bg-${stat.color}-100`}>
                   <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
             </CardContent>
           </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Herd Overview (Cattle)</CardTitle>
          <CardDescription>Live telemetry and health tracking via ear-tags.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-t border-slate-100">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-medium">Tag ID</th>
                  <th className="px-4 py-3 font-medium">Breed</th>
                  <th className="px-4 py-3 font-medium">Age</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Yield (Daily)</th>
                  <th className="px-4 py-3 font-medium">Last Vax</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { tag: "KE-9021", breed: "Holstein", age: "4 Yrs", status: "Healthy", yield: "24 L", vax: "2026-01-15" },
                  { tag: "KE-9022", breed: "Ayrshire", age: "3 Yrs", status: "Observation", yield: "18 L", vax: "2026-01-15" },
                  { tag: "KE-9023", breed: "Guernsey", age: "5 Yrs", status: "Healthy", yield: "22 L", vax: "2026-01-15" },
                ].map((animal) => (
                  <tr key={animal.tag} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-bold text-slate-900">{animal.tag}</td>
                    <td className="px-4 py-3 text-slate-600">{animal.breed}</td>
                    <td className="px-4 py-3 text-slate-600">{animal.age}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        animal.status === 'Healthy' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {animal.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{animal.yield}</td>
                    <td className="px-4 py-3 text-slate-600">{animal.vax}</td>
                    <td className="px-4 py-3 text-right">
                       <Button variant="ghost" size="sm" className="h-8">Profile</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
