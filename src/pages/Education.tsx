import { BookOpen, Video, Award, Clock } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

export default function Education() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Education & Certifications</h1>
          <p className="text-slate-500 mt-1">Upgrade your farming skills with interactive courses and guides.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Smart Irrigation Techniques", category: "Water Management", duration: "2 Hours", progress: 60, icon: Video, bg: "bg-blue-100", color: "text-blue-600" },
          { title: "Organic Pest Control", category: "Crop Health", duration: "1.5 Hours", progress: 0, icon: BookOpen, bg: "bg-emerald-100", color: "text-emerald-600" },
          { title: "Export Quality Standards (EU)", category: "Business", duration: "3 Hours", progress: 100, icon: Award, bg: "bg-orange-100", color: "text-orange-600" },
        ].map((course, i) => (
           <Card key={i} className="flex flex-col">
             <CardHeader className="pb-2">
               <div className="flex justify-between items-start">
                  <div className={`p-2 rounded-lg ${course.bg}`}>
                     <course.icon className={`h-5 w-5 ${course.color}`} />
                  </div>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-full uppercase tracking-wider">{course.category}</span>
               </div>
               <CardTitle className="text-lg mt-4">{course.title}</CardTitle>
             </CardHeader>
             <CardContent className="flex-1">
                <div className="flex items-center text-sm text-slate-500 mb-4">
                  <Clock className="h-4 w-4 mr-1" /> {course.duration}
                </div>
                
                {course.progress > 0 && course.progress < 100 && (
                   <div className="space-y-1">
                     <div className="flex justify-between text-xs font-medium text-slate-600">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                     </div>
                     <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${course.progress}%` }}></div>
                     </div>
                   </div>
                )}
                {course.progress === 100 && (
                   <div className="inline-flex items-center px-2 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded">
                      Completed & Certified
                   </div>
                )}
             </CardContent>
             <CardFooter className="pt-0">
                <Button className="w-full" variant={course.progress === 100 ? "outline" : "default"}>
                  {course.progress === 100 ? "View Certificate" : course.progress > 0 ? "Continue Course" : "Start Course"}
                </Button>
             </CardFooter>
           </Card>
        ))}
      </div>
    </div>
  )
}
