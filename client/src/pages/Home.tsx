import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { BarChart3, Target, TrendingUp, CheckSquare, Zap, Loader2 } from "lucide-react";
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useLocation } from "wouter";

export default function Home() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [auditUrl, setAuditUrl] = useState("https://pinegroveplumbing.ca");
  const [isAuditing, setIsAuditing] = useState(false);

  // Fetch real data from database
  const { data: audits, isLoading: auditsLoading } = trpc.audit.getAudits.useQuery();
  const { data: keywords, isLoading: keywordsLoading } = trpc.keywords.list.useQuery();
  const { data: tasks, isLoading: tasksLoading } = trpc.tasks.list.useQuery({});
  
  const runAuditMutation = trpc.audit.runAudit.useMutation();

  const handleRunAudit = async () => {
    if (!auditUrl.trim()) {
      alert("Please enter a website URL");
      return;
    }

    setIsAuditing(true);
    try {
      await runAuditMutation.mutateAsync({ websiteUrl: auditUrl });
      alert("Audit completed! Check the Audits page for results.");
    } catch (error) {
      alert("Error running audit. Please try again.");
    } finally {
      setIsAuditing(false);
    }
  };

  // Get latest audit
  const latestAudit = audits?.[0] || null;

  // Calculate stats
  const taskStats = {
    total: tasks?.length || 0,
    pending: tasks?.filter((t) => t.status === "pending").length || 0,
    inProgress: tasks?.filter((t) => t.status === "in_progress").length || 0,
    completed: tasks?.filter((t) => t.status === "completed").length || 0,
  };

  const keywordStats = {
    total: keywords?.length || 0,
    topTen: 0, // Will be populated from keyword rankings
  };

  const isLoading = auditsLoading || keywordsLoading || tasksLoading;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-cyan-500/10 to-orange-500/10 border border-cyan-500/30 rounded-lg p-8 backdrop-blur">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user?.name?.split(" ")[0] || "User"}!
          </h1>
          <p className="text-cyan-200">
            Monitor your SEO performance and track improvements for Pinegrove Plumbing
          </p>
        </div>

        {/* Quick Audit Section */}
        <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="text-orange-400" size={20} />
              Quick SEO Audit
            </CardTitle>
            <CardDescription className="text-cyan-200">
              Analyze your website for on-page SEO issues
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={auditUrl}
                onChange={(e) => setAuditUrl(e.target.value)}
                placeholder="Enter website URL"
                className="flex-1 px-4 py-2 bg-slate-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30"
              />
              <Button
                onClick={handleRunAudit}
                disabled={isAuditing || runAuditMutation.isPending}
                className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0"
              >
                {isAuditing || runAuditMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Auditing...
                  </>
                ) : (
                  "Run Audit"
                )}
              </Button>
            </div>

            {latestAudit ? (
              <div className="bg-slate-800/30 border border-cyan-500/20 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Latest Audit Score:</span>
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-orange-500 flex items-center justify-center">
                      <span className="text-white font-bold">{latestAudit.overallScore}</span>
                    </div>
                    <span className="text-cyan-300 font-semibold">/100</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="bg-slate-900/50 rounded p-2">
                    <p className="text-slate-400">Pages Analyzed</p>
                    <p className="text-cyan-300 font-semibold">{latestAudit?.pagesAnalyzed || 0}</p>
                  </div>
                  <div className="bg-slate-900/50 rounded p-2">
                    <p className="text-slate-400">Issues Found</p>
                    <p className="text-orange-300 font-semibold">{latestAudit?.issuesFound || 0}</p>
                  </div>
                  <div className="bg-slate-900/50 rounded p-2">
                    <p className="text-slate-400">Last Audit</p>
                    <p className="text-cyan-300 font-semibold text-xs">
                      {latestAudit?.createdAt ? new Date(latestAudit.createdAt).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() => navigate("/audits")}
                  variant="outline"
                  className="w-full text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/10"
                >
                  View Full Audit Report
                </Button>
              </div>
            ) : (
              <div className="bg-slate-800/30 border border-cyan-500/20 rounded-lg p-4 text-center text-slate-400">
                {isLoading ? "Loading audit data..." : "No audits yet. Run your first audit above!"}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Tasks Card */}
          <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur hover:border-cyan-500/40 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <CheckSquare size={16} className="text-cyan-400" />
                Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-white">{taskStats.total}</div>
                <div className="text-xs text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Pending:</span>
                    <span className="text-orange-300">{taskStats.pending}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>In Progress:</span>
                    <span className="text-cyan-300">{taskStats.inProgress}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Completed:</span>
                    <span className="text-green-300">{taskStats.completed}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Keywords Card */}
          <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur hover:border-cyan-500/40 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Target size={16} className="text-orange-400" />
                Keywords
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-white">{keywordStats.total}</div>
                <div className="text-xs text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Tracked Keywords</span>
                    <span className="text-cyan-300">{keywordStats.total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Top 10 Rankings</span>
                    <span className="text-green-300">{keywordStats.topTen}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audits Card */}
          <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur hover:border-cyan-500/40 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <BarChart3 size={16} className="text-cyan-400" />
                Latest Audit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-white">
                  {latestAudit?.overallScore || 0}
                </div>
                <div className="text-xs text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Score</span>
                    <span className="text-cyan-300">/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Issues Found</span>
                    <span className="text-orange-300">{latestAudit?.issuesFound || 0}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Metrics Card */}
          <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur hover:border-cyan-500/40 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <TrendingUp size={16} className="text-green-400" />
                Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-white">30</div>
                <div className="text-xs text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Data Points</span>
                    <span className="text-cyan-300">30 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Updated</span>
                    <span className="text-green-300">Today</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={() => navigate("/audits")}
            className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white border-0 h-12 text-base"
          >
            <Target className="mr-2" size={18} />
            View All Audits
          </Button>
          <Button
            onClick={() => navigate("/tasks")}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 h-12 text-base"
          >
            <CheckSquare className="mr-2" size={18} />
            Manage Tasks
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
