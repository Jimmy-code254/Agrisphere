import { useState } from "react";
import { Plus, Settings2, Trash2, Edit3, Navigation, Sprout, Tractor, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

const fieldsData = [
  { id: 1, name: "North Sector", crop: "Maize", size: "45 Ha", status: "Growing", plantDate: "2026-03-15", workers: 12 },
  { id: 2, name: "East Valley", crop: "Avocado", size: "120 Ha", status: "Harvesting", plantDate: "2021-08-01", workers: 45 },
  { id: 3, name: "River Bank", crop: "Tomatoes", size: "15 Ha", status: "Prepared", plantDate: "PENDING", workers: 5 },
];

export default function FarmManagement() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Farm & Field Management</h1>
          <p className="text-slate-500 mt-1">Manage crops, workers, machinery, and planting schedules.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add New Field
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-emerald-600 text-white border-emerald-700">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-emerald-100 font-medium mb-1">Total Cultivated</p>
                <h3 className="text-3xl font-bold">180 Ha</h3>
              </div>
              <div className="p-3 bg-emerald-500 rounded-lg">
                <Sprout className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4 text-emerald-100 text-sm font-medium">3 Active Crops</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 font-medium mb-1">Active Workers</p>
                <h3 className="text-3xl font-bold text-slate-900">62</h3>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 text-slate-500 text-sm font-medium">Across 3 Sectors</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 font-medium mb-1">Machinery Running</p>
                <h3 className="text-3xl font-bold text-slate-900">8 Units</h3>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <Tractor className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-4 text-slate-500 text-sm font-medium">Fuel Efficiency: 85%</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Field Overview</CardTitle>
          <CardDescription>Current status of all registered farm sectors.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-medium">Field Name</th>
                  <th className="px-4 py-3 font-medium">Crop</th>
                  <th className="px-4 py-3 font-medium">Size</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Planted Date</th>
                  <th className="px-4 py-3 font-medium">Workers</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {fieldsData.map((field) => (
                  <tr key={field.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-4 font-medium text-slate-900">{field.name}</td>
                    <td className="px-4 py-4 text-slate-600">{field.crop}</td>
                    <td className="px-4 py-4 text-slate-600">{field.size}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        field.status === 'Growing' ? 'bg-blue-100 text-blue-700' :
                        field.status === 'Harvesting' ? 'bg-emerald-100 text-emerald-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {field.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-slate-600">{field.plantDate}</td>
                    <td className="px-4 py-4 text-slate-600">{field.workers}</td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-emerald-600"><Navigation className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-blue-600"><Edit3 className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-red-600"><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
