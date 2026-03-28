import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { ArrowLeft, AlertCircle, CheckCircle, AlertTriangle, Info, Copy } from "lucide-react";
import { useState } from "react";

export default function AuditDetail() {
  const [, navigate] = useLocation();
  const [auditId, setAuditId] = useState<number | null>(null);
  const { data: auditDetails, isLoading } = trpc.audit.getAuditDetails.useQuery(
    { auditId: auditId || 0 },
    { enabled: !!auditId }
  );

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "high":
        return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "low":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      default:
        return "bg-slate-500/20 text-slate-300 border-slate-500/30";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <AlertCircle className="text-red-400" size={20} />;
      case "high":
        return <AlertTriangle className="text-orange-400" size={20} />;
      case "medium":
        return <AlertTriangle className="text-yellow-400" size={20} />;
      case "low":
        return <Info className="text-blue-400" size={20} />;
      default:
        return <Info className="text-slate-400" size={20} />;
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-slate-300">Loading audit details...</p>
        </div>
      </DashboardLayout>
    );
  }

  const issues = auditDetails?.issues || [];
  const criticalCount = issues.filter((i: any) => i.severity === "critical").length;
  const highCount = issues.filter((i: any) => i.severity === "high").length;
  const mediumCount = issues.filter((i: any) => i.severity === "medium").length;
  const lowCount = issues.filter((i: any) => i.severity === "low").length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button
            onClick={() => navigate("/audits")}
            variant="outline"
            size="sm"
            className="text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/10"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Audits
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-white">Audit Report</h2>
            <p className="text-cyan-200">Detailed SEO analysis and recommendations</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-red-500/20 backdrop-blur">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-red-400 text-sm font-medium mb-2">Critical</p>
                <p className="text-3xl font-bold text-red-300">{criticalCount}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-orange-500/20 backdrop-blur">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-orange-400 text-sm font-medium mb-2">High</p>
                <p className="text-3xl font-bold text-orange-300">{highCount}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-yellow-500/20 backdrop-blur">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-yellow-400 text-sm font-medium mb-2">Medium</p>
                <p className="text-3xl font-bold text-yellow-300">{mediumCount}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-blue-500/20 backdrop-blur">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-blue-400 text-sm font-medium mb-2">Low</p>
                <p className="text-3xl font-bold text-blue-300">{lowCount}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Issues List */}
        <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white">Issues Found ({issues.length})</CardTitle>
            <CardDescription className="text-cyan-200">
              Review and address each issue to improve your SEO score
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {issues.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="mx-auto mb-3 text-green-400" size={32} />
                <p className="text-slate-300">No issues found! Your site looks great.</p>
              </div>
            ) : (
              issues.map((issue: any, idx: number) => (
                <div
                  key={idx}
                  className={`border rounded-lg p-4 space-y-3 ${getSeverityColor(issue.severity)}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      {getSeverityIcon(issue.severity)}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-white mb-1 capitalize">
                          {issue.issueType.replace(/_/g, " ")}
                        </h4>
                        <p className="text-sm opacity-90">{issue.description}</p>
                      </div>
                    </div>
                    <Badge className={`capitalize whitespace-nowrap ${getSeverityColor(issue.severity)}`}>
                      {issue.severity}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="opacity-75 mb-1">Recommendation:</p>
                      <p className="opacity-90">{issue.recommendation}</p>
                    </div>

                    {issue.currentValue && (
                      <div>
                        <p className="opacity-75 mb-1">Current Value:</p>
                        <div className="bg-black/20 rounded px-3 py-2 font-mono text-xs break-all opacity-90">
                          {issue.currentValue}
                        </div>
                      </div>
                    )}

                    {issue.suggestedValue && (
                      <div>
                        <p className="opacity-75 mb-1">Suggested Value:</p>
                        <div className="bg-black/20 rounded px-3 py-2 font-mono text-xs break-all opacity-90 flex items-start justify-between gap-2">
                          <span>{issue.suggestedValue}</span>
                          <button className="opacity-50 hover:opacity-100 transition-opacity flex-shrink-0">
                            <Copy size={14} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <Button
                    size="sm"
                    className="w-full bg-gradient-to-r from-cyan-500/30 to-orange-500/30 hover:from-cyan-500/50 hover:to-orange-500/50 text-white border border-cyan-500/30"
                  >
                    Create Task for This Issue
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={() => navigate("/audits")}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white border-0"
          >
            Back to Audits
          </Button>
          <Button
            className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0"
          >
            Generate AI Suggestions
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
