import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Plus, Trash2, Globe, TrendingUp } from "lucide-react";

export default function CompetitorsManagement() {
  const [newCompetitorName, setNewCompetitorName] = useState("");
  const [newCompetitorUrl, setNewCompetitorUrl] = useState("");
  const [showForm, setShowForm] = useState(false);

  const { data: competitors, isLoading } = trpc.competitors.list.useQuery();
  const addCompetitorMutation = trpc.competitors.create.useMutation();

  const handleAddCompetitor = async () => {
    if (!newCompetitorName.trim() || !newCompetitorUrl.trim()) {
      alert("Please enter both company name and website URL");
      return;
    }

    try {
      await addCompetitorMutation.mutateAsync({
        businessName: newCompetitorName,
        website: newCompetitorUrl,
        serviceArea: "Penticton",
      });
      setNewCompetitorName("");
      setNewCompetitorUrl("");
      setShowForm(false);
    } catch (error) {
      alert("Error adding competitor");
    }
  };



  const competitorCount = competitors?.length || 0;
  const canAddMore = competitorCount < 10;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-500/10 to-orange-500/10 border border-cyan-500/30 rounded-lg p-8 backdrop-blur">
          <h1 className="text-3xl font-bold text-white mb-2">Competitor Analysis</h1>
          <p className="text-cyan-200">
            Track up to 10 local competitors and monitor their SEO performance
          </p>
        </div>

        {/* Add Competitor Form */}
        {showForm && (
          <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-white">Add New Competitor</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={newCompetitorName}
                  onChange={(e) => setNewCompetitorName(e.target.value)}
                  placeholder="e.g., Robin's Plumbing"
                  className="w-full px-4 py-2 bg-slate-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/60"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Website URL
                </label>
                <input
                  type="text"
                  value={newCompetitorUrl}
                  onChange={(e) => setNewCompetitorUrl(e.target.value)}
                  placeholder="e.g., https://robinsplumbing.ca"
                  className="w-full px-4 py-2 bg-slate-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/60"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleAddCompetitor}
                  disabled={addCompetitorMutation.isPending}
                  className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0"
                >
                  {addCompetitorMutation.isPending ? "Adding..." : "Add Competitor"}
                </Button>
                <Button
                  onClick={() => setShowForm(false)}
                  variant="outline"
                  className="text-cyan-300 border-cyan-500/30"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300">
                Competitors Tracked
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {competitorCount}/10
              </div>
              <p className="text-xs text-slate-400 mt-2">
                {canAddMore
                  ? `${10 - competitorCount} slots available`
                  : "Maximum competitors tracked"}
              </p>
            </CardContent>
          </Card>

          {!showForm && canAddMore && (
            <Button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 h-auto py-6 text-base"
            >
              <Plus className="mr-2" size={20} />
              Add Competitor
            </Button>
          )}
        </div>

        {/* Competitors List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Tracked Competitors</h2>

          {isLoading ? (
            <div className="text-center text-slate-400">Loading competitors...</div>
          ) : competitors && competitors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {competitors.map((competitor) => (
                <Card
                  key={competitor.id}
                  className="bg-slate-900/50 border-cyan-500/20 backdrop-blur hover:border-cyan-500/40 transition-colors"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-white flex items-center gap-2">
                          <Globe size={16} className="text-cyan-400" />
                          {competitor.businessName}
                        </CardTitle>
                        <CardDescription className="text-cyan-200 text-xs mt-1">
                          {competitor.website || "No website URL"}
                        </CardDescription>
                      </div>
                      <button
                        className="text-slate-500 cursor-not-allowed"
                        title="Delete feature coming soon"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-slate-800/30 rounded p-2">
                        <p className="text-slate-400">Service Area</p>
                        <p className="text-cyan-300 font-semibold">
                          {competitor.serviceArea}
                        </p>
                      </div>
                      <div className="bg-slate-800/30 rounded p-2">
                        <p className="text-slate-400">Added</p>
                        <p className="text-cyan-300 font-semibold text-xs">
                          {new Date(competitor.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/10 text-sm"
                    >
                      <TrendingUp size={14} className="mr-2" />
                      View Analysis
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
              <CardContent className="pt-6 text-center">
                <p className="text-slate-400 mb-4">No competitors tracked yet</p>
                {canAddMore && (
                  <Button
                    onClick={() => setShowForm(true)}
                    className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0"
                  >
                    <Plus className="mr-2" size={16} />
                    Add Your First Competitor
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Info Section */}
        <Card className="bg-slate-900/50 border-orange-500/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white">How Competitor Analysis Works</CardTitle>
          </CardHeader>
          <CardContent className="text-slate-300 space-y-2 text-sm">
            <p>
              • Add up to 10 local competitors to track their SEO performance
            </p>
            <p>
              • The system will analyze their website structure and keywords
            </p>
            <p>
              • Compare keyword rankings between your site and competitors
            </p>
            <p>
              • Identify SEO gaps and opportunities in your market
            </p>
            <p>
              • Track backlink profiles and domain authority trends
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
