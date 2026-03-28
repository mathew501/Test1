import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Target } from "lucide-react";

export default function Keywords() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Keyword Tracking</h2>
          <p className="text-cyan-200">Track and monitor your target keywords</p>
        </div>
        <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
          <CardContent className="py-12 text-center">
            <Target className="mx-auto mb-4 text-orange-400" size={32} />
            <p className="text-slate-300">Keywords module coming soon</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
