import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { CheckSquare, Plus, Calendar } from "lucide-react";

export default function Tasks() {
  const { data: tasks = [], isLoading } = trpc.tasks.list.useQuery({});
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  const taskStats = {
    pending: tasks.filter((t: any) => t.status === "pending").length,
    inProgress: tasks.filter((t: any) => t.status === "in_progress").length,
    completed: tasks.filter((t: any) => t.status === "completed").length,
  };

  const filteredTasks = selectedStatus
    ? tasks.filter((t: any) => t.status === selectedStatus)
    : tasks;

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

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-slate-300">Loading tasks...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">SEO Tasks</h2>
            <p className="text-cyan-200">Manage your on-site and off-site SEO tasks</p>
          </div>
          <Button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0"
          >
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
          {filteredTasks.length === 0 ? (
            <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
              <CardContent className="py-12 text-center">
                <CheckSquare className="mx-auto mb-4 text-cyan-400" size={32} />
                <p className="text-slate-300 mb-4">
                  {selectedStatus ? "No tasks with this status" : "No tasks yet"}
                </p>
                <Button
                  onClick={() => setShowCreateForm(true)}
                  className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0"
                >
                  Create Your First Task
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredTasks.map((task: any) => (
              <Card key={task.id} className="bg-slate-900/50 border-cyan-500/20 backdrop-blur hover:border-cyan-500/40 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-white truncate">
                          {task.title}
                        </h3>
                        <Badge className={`capitalize whitespace-nowrap ${getStatusColor(task.status)}`}>
                          {task.status.replace(/_/g, " ")}
                        </Badge>
                      </div>
                      {task.description && (
                        <p className="text-slate-300 text-sm mb-3">{task.description}</p>
                      )}
                      <div className="flex items-center gap-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date"}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-shrink-0">
                      {task.status !== "completed" && (
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-cyan-500/50 to-orange-500/50 hover:from-cyan-500 hover:to-orange-500 text-white border-0"
                        >
                          {task.status === "pending" ? "Start" : "Complete"}
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-slate-300 border-slate-500/30 hover:bg-slate-800/50"
                      >
                        Edit
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
