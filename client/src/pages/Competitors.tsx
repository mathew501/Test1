import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { TrendingUp, Globe, Link2, Star, AlertCircle, Plus } from "lucide-react";

export default function Competitors() {
  const { user } = useAuth();

  // Mock competitor data
  const competitors = [
    {
      id: 1,
      name: "Robin's Plumbing",
      website: "robinsplumbing.ca",
      gbpRating: 4.7,
      reviews: 234,
      keywords: 18,
      backlinks: 45,
      domainAuthority: 38,
      topKeywords: ["plumber penticton", "emergency plumbing", "pipe repair"],
    },
    {
      id: 2,
      name: "Edgewater Plumbing",
      website: "edgewaterplumbing.ca",
      gbpRating: 4.5,
      reviews: 156,
      keywords: 12,
      backlinks: 32,
      domainAuthority: 32,
      topKeywords: ["plumbing services penticton", "water heater repair", "drain cleaning"],
    },
    {
      id: 3,
      name: "Okanagan Plumbing Co",
      website: "okanaganplumbing.com",
      gbpRating: 4.3,
      reviews: 89,
      keywords: 8,
      backlinks: 18,
      domainAuthority: 28,
      topKeywords: ["plumber near me", "emergency plumber", "residential plumbing"],
    },
  ];

  const comparisonData = [
    {
      metric: "GBP Rating",
      "Pinegrove": 4.8,
      "Robin's": 4.7,
      "Edgewater": 4.5,
      "Okanagan": 4.3,
    },
    {
      metric: "Reviews",
      "Pinegrove": 156,
      "Robin's": 234,
      "Edgewater": 156,
      "Okanagan": 89,
    },
    {
      metric: "Keywords Ranking",
      "Pinegrove": 24,
      "Robin's": 18,
      "Edgewater": 12,
      "Okanagan": 8,
    },
    {
      metric: "Backlinks",
      "Pinegrove": 52,
      "Robin's": 45,
      "Edgewater": 32,
      "Okanagan": 18,
    },
    {
      metric: "Domain Authority",
      "Pinegrove": 42,
      "Robin's": 38,
      "Edgewater": 32,
      "Okanagan": 28,
    },
  ];

  const radarData = [
    { category: "GBP Rating", Pinegrove: 96, Robin: 94, Edgewater: 90 },
    { category: "Reviews", Pinegrove: 85, Robin: 95, Edgewater: 80 },
    { category: "Keywords", Pinegrove: 92, Robin: 85, Edgewater: 75 },
    { category: "Backlinks", Pinegrove: 88, Robin: 82, Edgewater: 70 },
    { category: "DA", Pinegrove: 90, Robin: 85, Edgewater: 78 },
  ];

  const rankingComparison = [
    { keyword: "plumber penticton", pinegrove: 2, robin: 3, edgewater: 5 },
    { keyword: "emergency plumbing", pinegrove: 4, robin: 2, edgewater: 6 },
    { keyword: "drain cleaning", pinegrove: 3, robin: 5, edgewater: 2 },
    { keyword: "pipe repair", pinegrove: 5, robin: 1, edgewater: 8 },
    { keyword: "water heater repair", pinegrove: 6, robin: 4, edgewater: 1 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Competitor Analysis</h1>
        <p className="text-cyan-100">Track and compare your performance against local competitors</p>
      </div>

      {/* Add Competitor Button */}
      <div className="flex justify-end">
        <Button className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Competitor
        </Button>
      </div>

      {/* Competitors Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {competitors.map((competitor) => (
          <Card key={competitor.id} className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 hover:border-cyan-500/50 transition-colors">
            <CardHeader>
              <CardTitle className="text-white text-lg">{competitor.name}</CardTitle>
              <CardDescription className="text-cyan-300">{competitor.website}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400">GBP Rating</p>
                  <p className="text-lg font-bold text-white flex items-center gap-1">
                    {competitor.gbpRating}
                    <Star className="w-3 h-3 text-amber-400" />
                  </p>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400">Reviews</p>
                  <p className="text-lg font-bold text-white">{competitor.reviews}</p>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400">Keywords</p>
                  <p className="text-lg font-bold text-white">{competitor.keywords}</p>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400">Backlinks</p>
                  <p className="text-lg font-bold text-white">{competitor.backlinks}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-700">
                <p className="text-xs font-medium text-slate-400 mb-2">Top Keywords</p>
                <div className="flex flex-wrap gap-1">
                  {competitor.topKeywords.map((kw, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs bg-slate-700 text-cyan-300">
                      {kw}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart Comparison */}
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="metric" stroke="#94a3b8" fontSize={12} angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #475569",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#e2e8f0" }}
                />
                <Legend />
                <Bar dataKey="Pinegrove" fill="#06b6d4" />
                <Bar dataKey="Robin's" fill="#ea580c" />
                <Bar dataKey="Edgewater" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Radar Chart */}
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Competitive Position</CardTitle>
            <CardDescription>Overall SEO strength comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="category" stroke="#94a3b8" />
                <PolarRadiusAxis stroke="#94a3b8" />
                <Radar name="Pinegrove" dataKey="Pinegrove" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.25} />
                <Radar name="Robin's" dataKey="Robin" stroke="#ea580c" fill="#ea580c" fillOpacity={0.15} />
                <Radar name="Edgewater" dataKey="Edgewater" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Keyword Ranking Comparison */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Keyword Ranking Comparison</CardTitle>
          <CardDescription>Head-to-head ranking positions for key local keywords</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-300 font-medium">Keyword</th>
                  <th className="text-center py-3 px-4 text-slate-300 font-medium">Pinegrove</th>
                  <th className="text-center py-3 px-4 text-slate-300 font-medium">Robin's</th>
                  <th className="text-center py-3 px-4 text-slate-300 font-medium">Edgewater</th>
                  <th className="text-center py-3 px-4 text-slate-300 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {rankingComparison.map((row, idx) => {
                  const minRank = Math.min(row.pinegrove, row.robin, row.edgewater);
                  const isLeading = row.pinegrove === minRank;
                  return (
                    <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                      <td className="py-3 px-4 text-white">{row.keyword}</td>
                      <td className={`text-center py-3 px-4 font-bold ${isLeading ? "text-cyan-400" : "text-slate-300"}`}>
                        #{row.pinegrove}
                      </td>
                      <td className="text-center py-3 px-4 text-slate-400">#{row.robin}</td>
                      <td className="text-center py-3 px-4 text-slate-400">#{row.edgewater}</td>
                      <td className="text-center py-3 px-4">
                        {isLeading ? (
                          <Badge className="bg-green-600">Leading</Badge>
                        ) : row.pinegrove < 5 ? (
                          <Badge className="bg-amber-600">Top 5</Badge>
                        ) : (
                          <Badge className="bg-slate-600">Outside Top 5</Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Opportunities */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            Competitive Opportunities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-4 bg-green-900/20 border border-green-700/50 rounded-lg">
              <p className="text-sm font-medium text-green-200">Leading in 3 key keywords</p>
              <p className="text-xs text-green-100 mt-1">Maintain advantage with consistent content updates</p>
            </div>
            <div className="p-4 bg-cyan-900/20 border border-cyan-700/50 rounded-lg">
              <p className="text-sm font-medium text-cyan-200">Robin's has more reviews</p>
              <p className="text-xs text-cyan-100 mt-1">Focus on review generation campaigns to close the gap</p>
            </div>
            <div className="p-4 bg-purple-900/20 border border-purple-700/50 rounded-lg">
              <p className="text-sm font-medium text-purple-200">Backlink opportunity</p>
              <p className="text-xs text-purple-100 mt-1">Target the same 7 sites linking to competitors</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
