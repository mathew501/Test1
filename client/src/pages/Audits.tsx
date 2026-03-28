import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { AlertCircle, CheckCircle, TrendingDown } from "lucide-react";

export default function Audits() {
  const { data: audits, isLoading } = trpc.audit.getAudits.useQuery();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-slate-300">Loading audits...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">SEO Audits</h2>
          <p className="text-cyan-200">
            View your website SEO audit history and detailed issue reports
          </p>
        </div>

        {!audits || audits.length === 0 ? (
          <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
            <CardContent className="py-12 text-center">
              <AlertCircle className="mx-auto mb-4 text-orange-400" size={32} />
              <p className="text-slate-300 mb-4">No audits yet</p>
              <p className="text-slate-400 text-sm mb-6">
                Run your first SEO audit from the dashboard to get started
              </p>
              <Button className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0">
                Go to Dashboard
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {audits.map((audit: any) => (
              <Card key={audit.id} className="bg-slate-900/50 border-cyan-500/20 backdrop-blur hover:border-cyan-500/40 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-white flex items-center gap-2">
                        <span>{audit.websiteUrl}</span>
                        {audit.overallScore >= 80 && (
                          <CheckCircle className="text-green-400" size={20} />
                        )}
                        {audit.overallScore < 80 && audit.overallScore >= 60 && (
                          <AlertCircle className="text-orange-400" size={20} />
                        )}
                        {audit.overallScore < 60 && (
                          <TrendingDown className="text-red-400" size={20} />
                        )}
                      </CardTitle>
                      <CardDescription className="text-cyan-300">
                        {new Date(audit.auditDate).toLocaleDateString()} at{" "}
                        {new Date(audit.auditDate).toLocaleTimeString()}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-white mb-1">
                        {audit.overallScore}
                      </div>
                      <div className="text-sm text-slate-400">/100</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <p className="text-slate-400 text-sm">Pages Analyzed</p>
                      <p className="text-cyan-300 font-semibold text-lg">
                        {audit.pagesAnalyzed}
                      </p>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <p className="text-slate-400 text-sm">Issues Found</p>
                      <p className="text-orange-300 font-semibold text-lg">
                        {audit.issuesFound}
                      </p>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <p className="text-slate-400 text-sm">Status</p>
                      <p className="text-green-300 font-semibold text-lg">Completed</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/10"
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
