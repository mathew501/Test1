import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { CheckSquare, Plus, Calendar, AlertCircle, Zap } from "lucide-react";

export default function Tasks() {
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  // Mock task data
  const mockTasks = [
    {
      id: 1,
      title: "Add schema markup to service pages",
      description: "Implement LocalBusiness schema on all service pages",
      type: "technical_seo",
      priority: "high",
      status: "in_progress",
      dueDate: "2026-04-15",
      progress: 60,
    },
    {
      id: 2,
      title: "Build citations in local directories",
      description: "Submit business info to Yelp, HomeAdvisor, BBB, Angie's List",
      type: "citation_building",
      priority: "critical",
      status: "pending",
      dueDate: "2026-04-10",
      progress: 0,
    },
    {
      id: 3,
      title: "Generate customer reviews",
      description: "Request 10 new reviews from recent customers",
      type: "gbp_optimization",
      priority: "high",
      status: "pending",
      dueDate: "2026-04-20",
      progress: 0,
    },
    {
      id: 4,
      title: "Optimize Google Business Profile",
      description: "Update photos, posts, and business information",
      type: "gbp_optimization",
      priority: "high",
      status: "completed",
      dueDate: "2026-03-25",
      progress: 100,
    },
    {
      id: 5,
      title: "Create service area pages",
      description: "Build dedicated pages for Penticton, Summerland, Naramata, Okanagan Falls, Kaleden",
      type: "on_page_optimization",
      priority: "high",
      status: "in_progress",
      dueDate: "2026-04-30",
      progress: 40,
    },
    {
      id: 6,
      title: "Backlink outreach campaign",
      description: "Contact local business directories and news sites for backlinks",
      type: "backlink_outreach",
      priority: "medium",
      status: "pending",
      dueDate: "2026-05-10",
      progress: 0,
    },
  ];

  const tasks = mockTasks;

  const taskStats = {
    pending: tasks.filter((t: any) => t.status === "pending").length,
    inProgress: tasks.filter((t: any) => t.status === "in_progress").length,
    completed: tasks.filter((t: any) => t.status === "completed").length,
  };

  const filteredTasks = selectedStatus
    ? tasks.filter((t: any) => t.status === selectedStatus)
    : tasks;

  const getTaskTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      on_page_optimization: "bg-blue-600",
      citation_building: "bg-purple-600",
      backlink_outreach: "bg-pink-600",
      gbp_optimization: "bg-amber-600",
      directory_submission: "bg-green-600",
      social_media: "bg-cyan-600",
      content_creation: "bg-indigo-600",
      technical_seo: "bg-orange-600",
    };
    return colors[type] || "bg-slate-600";
  };

  const getPriorityIcon = (priority: string) => {
    if (priority === "critical") return <AlertCircle className="w-4 h-4 text-red-400" />;
    if (priority === "high") return <Zap className="w-4 h-4 text-orange-400" />;
    return null;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-slate-500/20 text-slate-300 border-slate-500/30";
      case "in_progress":
        return "bg-cyan-500/20 text-cyan-300 border-cyan-500/30";
      case "completed":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      default:
        return "bg-slate-500/20 text-slate-300 border-slate-500/30";
    }
  };

  return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">SEO Tasks</h1>
            <p className="text-cyan-100">Track and manage your on-site and off-site SEO work</p>
          </div>
          <Button className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0">
            <Plus size={18} className="mr-2" />
            New Task
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Card
            className={`bg-slate-900/50 border-slate-500/20 backdrop-blur cursor-pointer transition-colors ${
              selectedStatus === "pending" ? "border-cyan-500/50" : ""
            }`}
            onClick={() => setSelectedStatus(selectedStatus === "pending" ? null : "pending")}
          >
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-slate-400 text-sm font-medium mb-2">Pending</p>
                <p className="text-3xl font-bold text-slate-300">{taskStats.pending}</p>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`bg-slate-900/50 border-cyan-500/20 backdrop-blur cursor-pointer transition-colors ${
              selectedStatus === "in_progress" ? "border-cyan-500/50" : ""
            }`}
            onClick={() => setSelectedStatus(selectedStatus === "in_progress" ? null : "in_progress")}
          >
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-cyan-400 text-sm font-medium mb-2">In Progress</p>
                <p className="text-3xl font-bold text-cyan-300">{taskStats.inProgress}</p>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`bg-slate-900/50 border-green-500/20 backdrop-blur cursor-pointer transition-colors ${
              selectedStatus === "completed" ? "border-green-500/50" : ""
            }`}
            onClick={() => setSelectedStatus(selectedStatus === "completed" ? null : "completed")}
          >
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-green-400 text-sm font-medium mb-2">Completed</p>
                <p className="text-3xl font-bold text-green-300">{taskStats.completed}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-3">
          {filteredTasks.map((task: any) => (
            <Card key={task.id} className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 hover:border-cyan-500/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <Badge className={getTaskTypeColor(task.type)}>{task.type.replace(/_/g, " ")}</Badge>
                      <div className="flex items-center gap-1">
                        {getPriorityIcon(task.priority)}
                        <Badge className={task.priority === "critical" ? "bg-red-600" : task.priority === "high" ? "bg-orange-600" : "bg-yellow-600"}>
                          {task.priority.toUpperCase()}
                        </Badge>
                      </div>
                      <Badge
                        variant={task.status === "completed" ? "default" : "secondary"}
                        className={
                          task.status === "completed"
                            ? "bg-green-600"
                            : task.status === "in_progress"
                              ? "bg-blue-600"
                              : "bg-slate-600"
                        }
                      >
                        {task.status === "in_progress" ? "In Progress" : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-1">{task.title}</h3>
                    <p className="text-sm text-slate-300 mb-3">{task.description}</p>

                    {/* Progress Bar */}
                    {task.status !== "completed" && (
                      <div className="mb-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-slate-400">Progress</span>
                          <span className="text-xs font-medium text-cyan-400">{task.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-cyan-500 to-orange-500 h-2 rounded-full transition-all"
                            style={{ width: `${task.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" className="border-slate-600 hover:bg-slate-700">
                      View
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
}
