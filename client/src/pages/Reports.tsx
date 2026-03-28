import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

export default function Reports() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Reports</h2>
          <p className="text-cyan-200">View your SEO performance reports</p>
        </div>
        <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
          <CardContent className="py-12 text-center">
            <BarChart3 className="mx-auto mb-4 text-green-400" size={32} />
            <p className="text-slate-300">Reports module coming soon</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
