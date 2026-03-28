import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Download, TrendingUp, Calendar, ArrowUp, ArrowDown } from "lucide-react";

export default function Reports() {
  // Mock data for reports
  const rankingHistory = [
    { month: "Jan", position: 12, visibility: 45 },
    { month: "Feb", position: 10, visibility: 52 },
    { month: "Mar", position: 8, visibility: 61 },
    { month: "Apr", position: 6, visibility: 72 },
    { month: "May", position: 5, visibility: 85 },
    { month: "Jun", position: 3, visibility: 94 },
  ];

  const trafficData = [
    { week: "Week 1", organic: 120, direct: 45, referral: 30 },
    { week: "Week 2", organic: 145, direct: 52, referral: 38 },
    { week: "Week 3", organic: 168, direct: 48, referral: 42 },
    { week: "Week 4", organic: 195, direct: 61, referral: 55 },
  ];

  const conversionData = [
    { name: "Calls", value: 45 },
    { name: "Form Submissions", value: 32 },
    { name: "Chat Inquiries", value: 18 },
    { name: "Email Inquiries", value: 12 },
  ];

  const COLORS = ["#06b6d4", "#ea580c", "#8b5cf6", "#ec4899"];

  const metrics = [
    {
      label: "Organic Traffic",
      value: "+195",
      change: "+62%",
      trend: "up",
      period: "Last 30 days",
    },
    {
      label: "Avg. Ranking Position",
      value: "3.2",
      change: "-9 positions",
      trend: "up",
      period: "Improved from 12.2",
    },
    {
      label: "Keywords Ranking",
      value: "24",
      change: "+8",
      trend: "up",
      period: "Top 10 rankings",
    },
    {
      label: "Conversion Rate",
      value: "3.8%",
      change: "+1.2%",
      trend: "up",
      period: "From organic traffic",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">SEO Reports & Analytics</h1>
        <p className="text-cyan-100">Track your SEO performance and ROI over time</p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 flex-wrap">
        <Button className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white">
          <Download className="w-4 h-4 mr-2" />
          Download Report
        </Button>
        <Button variant="outline" className="border-slate-600 hover:bg-slate-700">
          <Calendar className="w-4 h-4 mr-2" />
          Schedule Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, idx) => (
          <Card key={idx} className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400">{metric.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-3xl font-bold text-white">{metric.value}</div>
                  <p className="text-xs text-slate-400 mt-1">{metric.period}</p>
                </div>
                <div className={`flex items-center gap-1 ${metric.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                  {metric.trend === "up" ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                  <span className="text-sm font-medium">{metric.change}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Ranking & Visibility Trend */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            Ranking Position & Visibility Trend
          </CardTitle>
          <CardDescription>Average ranking position and search visibility over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={rankingHistory}>
              <defs>
                <linearGradient id="colorPosition" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorVisibility" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ea580c" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ea580c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" yAxisId="left" />
              <YAxis stroke="#94a3b8" yAxisId="right" orientation="right" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Legend />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="position"
                stroke="#06b6d4"
                fillOpacity={1}
                fill="url(#colorPosition)"
                name="Avg. Position"
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="visibility"
                stroke="#ea580c"
                fillOpacity={1}
                fill="url(#colorVisibility)"
                name="Visibility %"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Traffic Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Over Time */}
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Traffic by Source</CardTitle>
            <CardDescription>Weekly organic, direct, and referral traffic</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="week" stroke="#94a3b8" />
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
                <Bar dataKey="organic" fill="#06b6d4" name="Organic" />
                <Bar dataKey="direct" fill="#ea580c" name="Direct" />
                <Bar dataKey="referral" fill="#8b5cf6" name="Referral" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Conversion Sources */}
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Conversion Sources</CardTitle>
            <CardDescription>Customer inquiries by type (last 30 days)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={conversionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {conversionData.map((entry, index) => (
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
          </CardContent>
        </Card>
      </div>

      {/* ROI Summary */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">ROI Summary</CardTitle>
          <CardDescription>Estimated return on SEO investment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-sm text-slate-400 mb-2">Estimated Monthly Value</p>
              <p className="text-3xl font-bold text-cyan-400">$4,200</p>
              <p className="text-xs text-slate-400 mt-2">Based on 195 monthly organic visitors at $21.50 avg. value</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-sm text-slate-400 mb-2">Cost Per Acquisition</p>
              <p className="text-3xl font-bold text-orange-400">$85</p>
              <p className="text-xs text-slate-400 mt-2">Down from $145 three months ago</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-sm text-slate-400 mb-2">Payback Period</p>
              <p className="text-3xl font-bold text-green-400">2.1 mo</p>
              <p className="text-xs text-slate-400 mt-2">Time to recover SEO investment</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Scheduled Reports */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Scheduled Reports</CardTitle>
          <CardDescription>Automated SEO performance reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <div>
                <p className="font-medium text-white">Weekly Performance Report</p>
                <p className="text-sm text-slate-400">Every Monday at 9:00 AM</p>
              </div>
              <Badge className="bg-green-600">Active</Badge>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <div>
                <p className="font-medium text-white">Monthly ROI Report</p>
                <p className="text-sm text-slate-400">First day of each month</p>
              </div>
              <Badge className="bg-green-600">Active</Badge>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <div>
                <p className="font-medium text-white">Competitor Analysis Report</p>
                <p className="text-sm text-slate-400">Quarterly on the 15th</p>
              </div>
              <Badge className="bg-amber-600">Inactive</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
