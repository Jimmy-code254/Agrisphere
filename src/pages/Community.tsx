import { Users, MessageSquare, Video, Calendar, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

export default function Community() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">AgriSphere Community</h1>
          <p className="text-slate-500 mt-1">Connect with experts, share success stories, and learn from other farmers.</p>
        </div>
        <Button>
          <MessageSquare className="h-4 w-4 mr-2" />
          New Topic
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search discussions, experts, or events..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {[
            { tag: "Disease Management", author: "Dr. K. Njoroge", title: "Managing Maize Lethal Necrosis in Rift Valley", replies: 24, likes: 156, time: "2 hours ago" },
            { tag: "Market Insights", author: "Jane W.", title: "Export requirements for Hass Avocados to EU", replies: 12, likes: 89, time: "5 hours ago" },
            { tag: "Success Story", author: "Musa T.", title: "How 2 years of precision irrigation doubled my yield", replies: 45, likes: 312, time: "1 day ago" },
          ].map((topic, i) => (
             <Card key={i} className="hover:border-emerald-500/50 transition-colors cursor-pointer">
               <CardContent className="p-5 flex gap-4">
                 <div className="h-10 w-10 bg-slate-100 rounded-full flex shrink-0 items-center justify-center">
                   <Users className="h-5 w-5 text-slate-400" />
                 </div>
                 <div className="flex-1">
                   <div className="flex items-center gap-2 mb-1">
                     <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{topic.tag}</span>
                     <span className="text-xs text-slate-400">• Posted by {topic.author}</span>
                     <span className="text-xs text-slate-400">• {topic.time}</span>
                   </div>
                   <h3 className="font-bold text-slate-900 text-lg mb-2">{topic.title}</h3>
                   <div className="flex gap-4 text-sm font-medium text-slate-500">
                      <span className="flex items-center"><MessageSquare className="h-4 w-4 mr-1" /> {topic.replies} Replies</span>
                      <span className="flex items-center">👍 {topic.likes} Likes</span>
                   </div>
                 </div>
               </CardContent>
             </Card>
          ))}
        </div>

        <div className="space-y-6">
           <Card>
             <CardHeader className="pb-3">
               <CardTitle className="text-lg flex items-center"><Video className="h-5 w-5 mr-2 text-blue-500" /> Upcoming Webinars</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="flex gap-3">
                   <div className="bg-blue-50 text-blue-700 flex flex-col items-center justify-center p-2 rounded-lg min-w-[50px] font-bold text-sm text-center">
                     <span>Oct</span>
                     <span className="text-xl">15</span>
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-900 text-sm">Precision Agriculture Basics</h4>
                     <p className="text-xs text-slate-500 my-1">Hosted by Agronomy Inst.</p>
                     <Button variant="outline" size="sm" className="h-7 text-xs">Register</Button>
                   </div>
                </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  )
}
