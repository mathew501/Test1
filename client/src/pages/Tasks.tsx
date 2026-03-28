import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { CheckSquare } from "lucide-react";

export default function Tasks() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">SEO Tasks</h2>
          <p className="text-cyan-200">Manage your on-site and off-site SEO tasks</p>
        </div>
        <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
          <CardContent className="py-12 text-center">
            <CheckSquare className="mx-auto mb-4 text-cyan-400" size={32} />
            <p className="text-slate-300">Tasks module coming soon</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
