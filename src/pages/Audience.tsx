import { motion } from "framer-motion";
import { Users, MapPin, Clock, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const ageData = [
  { name: "18-24", value: 25, color: "hsl(160, 84%, 39%)" },
  { name: "25-34", value: 35, color: "hsl(262, 83%, 58%)" },
  { name: "35-44", value: 22, color: "hsl(200, 80%, 55%)" },
  { name: "45-54", value: 12, color: "hsl(38, 92%, 50%)" },
  { name: "55+", value: 6, color: "hsl(340, 75%, 55%)" },
];

const locationData = [
  { country: "USA", followers: 18400 },
  { country: "UK", followers: 8200 },
  { country: "India", followers: 6800 },
  { country: "Canada", followers: 4500 },
  { country: "Germany", followers: 3200 },
];

const activeHours = [
  { hour: "6AM", activity: 12 }, { hour: "8AM", activity: 28 }, { hour: "10AM", activity: 45 },
  { hour: "12PM", activity: 65 }, { hour: "2PM", activity: 82 }, { hour: "4PM", activity: 70 },
  { hour: "6PM", activity: 58 }, { hour: "8PM", activity: 90 }, { hour: "10PM", activity: 55 },
];

export default function Audience() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Audience Insights</h1>
        <p className="text-muted-foreground text-sm mt-1">Understand your audience for better engagement</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5">
          <h2 className="text-base font-display font-semibold text-foreground mb-4">Age Distribution</h2>
          <div className="h-56 flex items-center">
            <ResponsiveContainer width="50%" height="100%">
              <PieChart>
                <Pie data={ageData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={2} stroke="hsl(0, 0%, 100%)">
                  {ageData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {ageData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-sm">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-muted-foreground">{d.name}</span>
                  <span className="ml-auto font-medium text-foreground">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-primary" />
            <h2 className="text-base font-display font-semibold text-foreground">Peak Activity Hours</h2>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activeHours}>
                <XAxis dataKey="hour" stroke="hsl(220, 10%, 46%)" fontSize={11} />
                <YAxis stroke="hsl(220, 10%, 46%)" fontSize={11} />
                <Tooltip contentStyle={{ background: "hsl(0, 0%, 100%)", border: "1px solid hsl(220, 13%, 90%)", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="activity" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-primary" />
          <h2 className="text-base font-display font-semibold text-foreground">Top Locations</h2>
        </div>
        <div className="space-y-3">
          {locationData.map((loc) => (
            <div key={loc.country} className="flex items-center gap-3">
              <span className="text-sm font-medium text-foreground w-20">{loc.country}</span>
              <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(loc.followers / 18400) * 100}%` }} />
              </div>
              <span className="text-sm text-muted-foreground w-16 text-right">{(loc.followers / 1000).toFixed(1)}K</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
