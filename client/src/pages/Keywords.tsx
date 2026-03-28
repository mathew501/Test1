import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target, Plus } from "lucide-react";
import { useState } from "react";

export default function Keywords() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  const serviceAreas = ["Penticton", "Summerland", "Naramata", "Okanagan Falls", "Kaleden"];
  const keywords = [];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Keyword Tracking</h2>
            <p className="text-cyan-200">Monitor your target keywords and rankings</p>
          </div>
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0"
          >
            <Plus size={18} className="mr-2" />
            Add Keyword
          </Button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedArea(null)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              selectedArea === null
                ? "bg-cyan-500/30 text-cyan-300 border border-cyan-500/50"
                : "bg-slate-800/50 text-slate-300 border border-slate-500/20 hover:border-slate-500/40"
            }`}
          >
            All Areas
          </button>
          {serviceAreas.map((area) => (
            <button
              key={area}
              onClick={() => setSelectedArea(area)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedArea === area
                  ? "bg-cyan-500/30 text-cyan-300 border border-cyan-500/50"
                  : "bg-slate-800/50 text-slate-300 border border-slate-500/20 hover:border-slate-500/40"
              }`}
            >
              {area}
            </button>
          ))}
        </div>

        {showAddForm && (
          <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Keyword</label>
                  <input
                    type="text"
                    placeholder="e.g., emergency plumber penticton"
                    className="w-full px-4 py-2 bg-slate-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/60"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Service Area</label>
                  <select className="w-full px-4 py-2 bg-slate-800/50 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500/60">
                    {serviceAreas.map((area) => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  onClick={() => setShowAddForm(false)}
                  variant="outline"
                  className="flex-1 text-slate-300 border-slate-500/30 hover:bg-slate-800/50"
                >
                  Cancel
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0">
                  Add Keyword
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
          <CardContent className="py-12 text-center">
            <Target className="mx-auto mb-4 text-orange-400" size={32} />
            <p className="text-slate-300 mb-4">No keywords tracked yet</p>
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-white border-0"
            >
              Add Your First Keyword
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
