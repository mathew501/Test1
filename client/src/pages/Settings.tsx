import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Settings as SettingsIcon } from "lucide-react";

export default function Settings() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Settings</h2>
          <p className="text-cyan-200">Configure your SEO tool preferences</p>
        </div>
        <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
          <CardContent className="py-12 text-center">
            <SettingsIcon className="mx-auto mb-4 text-orange-400" size={32} />
            <p className="text-slate-300">Settings module coming soon</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
