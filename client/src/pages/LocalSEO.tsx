import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { MapPin, Globe, Star, Users, FileText, AlertCircle } from "lucide-react";

export default function LocalSEO() {
  const { user } = useAuth();

  // Mock data for local SEO metrics
  const gbpMetrics = {
    completeness: 85,
    reviews: 156,
    rating: 4.8,
    photos: 42,
    posts: 12,
  };

  const citationData = [
    { name: "Google My Business", status: "verified", date: "2026-03-25" },
    { name: "Yelp", status: "verified", date: "2026-03-20" },
    { name: "HomeAdvisor", status: "verified", date: "2026-03-18" },
    { name: "Angie's List", status: "pending", date: "2026-03-15" },
    { name: "BBB", status: "verified", date: "2026-03-10" },
  ];

  const napConsistency = [
    { name: "Penticton", consistency: 98 },
    { name: "Summerland", consistency: 95 },
    { name: "Naramata", consistency: 92 },
    { name: "Okanagan Falls", consistency: 90 },
    { name: "Kaleden", consistency: 88 },
  ];

  const serviceAreaPerformance = [
    { area: "Penticton", ranking: 3, volume: 450 },
    { area: "Summerland", ranking: 5, volume: 280 },
    { area: "Naramata", ranking: 8, volume: 120 },
    { area: "Okanagan Falls", ranking: 12, volume: 95 },
    { area: "Kaleden", ranking: 15, volume: 60 },
  ];

  const COLORS = ["#06b6d4", "#ea580c", "#8b5cf6", "#ec4899", "#f59e0b"];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Local SEO Analysis</h1>
        <p className="text-cyan-100">Optimize your local presence in Penticton and surrounding areas</p>
      </div>

      {/* Google Business Profile Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-cyan-400 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              GBP Completeness
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{gbpMetrics.completeness}%</div>
            <p className="text-xs text-slate-400 mt-1">Profile completion score</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-orange-400 flex items-center gap-2">
              <Star className="w-4 h-4" />
              Rating
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{gbpMetrics.rating}</div>
            <p className="text-xs text-slate-400 mt-1">Out of 5.0</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-purple-400 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Reviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{gbpMetrics.reviews}</div>
            <p className="text-xs text-slate-400 mt-1">Total reviews</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-pink-400 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Photos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{gbpMetrics.photos}</div>
            <p className="text-xs text-slate-400 mt-1">Business photos</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-amber-400 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Posts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{gbpMetrics.posts}</div>
            <p className="text-xs text-slate-400 mt-1">Recent posts</p>
          </CardContent>
        </Card>
      </div>

      {/* Citations & NAP Consistency */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Citations */}
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400" />
              Business Citations
            </CardTitle>
            <CardDescription>Verified across major directories</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {citationData.map((citation, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <div>
                    <p className="text-sm font-medium text-white">{citation.name}</p>
                    <p className="text-xs text-slate-400">{citation.date}</p>
                  </div>
                  <Badge
                    variant={citation.status === "verified" ? "default" : "secondary"}
                    className={citation.status === "verified" ? "bg-green-600" : "bg-amber-600"}
                  >
                    {citation.status === "verified" ? "✓ Verified" : "⏳ Pending"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* NAP Consistency */}
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">NAP Consistency by Area</CardTitle>
            <CardDescription>Name, Address, Phone consistency score</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={napConsistency}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #475569",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#e2e8f0" }}
                />
                <Bar dataKey="consistency" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Service Area Performance */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Service Area Performance</CardTitle>
          <CardDescription>Local keyword rankings and search volume by area</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Ranking Positions</h3>
              <div className="space-y-3">
                {serviceAreaPerformance.map((area, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">{area.area}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-cyan-500 to-orange-500 h-2 rounded-full"
                          style={{ width: `${(20 - area.ranking) * 5}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-white w-8 text-right">#{area.ranking}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Search Volume Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={serviceAreaPerformance}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ area, value }) => `${area}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="volume"
                  >
                    {serviceAreaPerformance.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "#e2e8f0" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            Local SEO Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-4 bg-amber-900/20 border border-amber-700/50 rounded-lg">
              <p className="text-sm font-medium text-amber-200">Add more photos to GBP</p>
              <p className="text-xs text-amber-100 mt-1">Businesses with 10+ photos get 2x more calls</p>
            </div>
            <div className="p-4 bg-cyan-900/20 border border-cyan-700/50 rounded-lg">
              <p className="text-sm font-medium text-cyan-200">Update service areas on GBP</p>
              <p className="text-xs text-cyan-100 mt-1">Ensure all 5 service areas are listed</p>
            </div>
            <div className="p-4 bg-purple-900/20 border border-purple-700/50 rounded-lg">
              <p className="text-sm font-medium text-purple-200">Increase citation consistency</p>
              <p className="text-xs text-purple-100 mt-1">Fix NAP inconsistencies in Kaleden listings</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
