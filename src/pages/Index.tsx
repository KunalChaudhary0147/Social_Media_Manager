import { motion } from "framer-motion";
import { TrendingUp, Users, Eye, MessageCircle, Sparkles } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import StatCard from "@/components/StatCard";

const chartData = [
  { name: "Mon", engagement: 240, reach: 400 },
  { name: "Tue", engagement: 300, reach: 520 },
  { name: "Wed", engagement: 280, reach: 480 },
  { name: "Thu", engagement: 420, reach: 680 },
  { name: "Fri", engagement: 380, reach: 620 },
  { name: "Sat", engagement: 500, reach: 780 },
  { name: "Sun", engagement: 460, reach: 720 },
];

const recentPosts = [
  { platform: "Twitter", content: "Just launched our new AI feature! 🚀", status: "Published", engagement: "2.4K" },
  { platform: "LinkedIn", content: "How AI is transforming social media marketing...", status: "Scheduled", engagement: "—" },
  { platform: "Instagram", content: "Behind the scenes of our product launch 📸", status: "Published", engagement: "1.8K" },
  { platform: "Twitter", content: "Thread: 10 tips for better engagement...", status: "Draft", engagement: "—" },
];

export default function Index() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Your social media performance at a glance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={TrendingUp} label="Total Engagement" value="12.4K" change="+12.5%" />
        <StatCard icon={Users} label="Followers" value="48.2K" change="+3.2%" />
        <StatCard icon={Eye} label="Impressions" value="284K" change="+18.7%" />
        <StatCard icon={MessageCircle} label="Comments" value="1,847" change="-2.1%" positive={false} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 glass-card rounded-xl p-5">
          <h2 className="text-base font-display font-semibold text-foreground mb-4">Engagement Overview</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="engagementGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="reachGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 90%)" />
                <XAxis dataKey="name" stroke="hsl(220, 10%, 46%)" fontSize={12} />
                <YAxis stroke="hsl(220, 10%, 46%)" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(0, 0%, 100%)", border: "1px solid hsl(220, 13%, 90%)", borderRadius: "8px", fontSize: "12px" }} />
                <Area type="monotone" dataKey="engagement" stroke="hsl(160, 84%, 39%)" fill="url(#engagementGradient)" strokeWidth={2} />
                <Area type="monotone" dataKey="reach" stroke="hsl(262, 83%, 58%)" fill="url(#reachGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <h2 className="text-base font-display font-semibold text-foreground">AI Suggestions</h2>
          </div>
          <div className="space-y-3">
            {["Post about trending #AIMarketing topic", "Best time to post: Thursday 2 PM", "Audience prefers video content (+40%)", "Engagement drops on weekends"].map((tip, i) => (
              <div key={i} className="p-3 rounded-lg bg-muted/50 border border-border/50">
                <p className="text-sm text-foreground">{tip}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-xl p-5">
        <h2 className="text-base font-display font-semibold text-foreground mb-4">Recent Posts</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-muted-foreground font-medium">Platform</th>
                <th className="text-left py-2 px-3 text-muted-foreground font-medium">Content</th>
                <th className="text-left py-2 px-3 text-muted-foreground font-medium">Status</th>
                <th className="text-left py-2 px-3 text-muted-foreground font-medium">Engagement</th>
              </tr>
            </thead>
            <tbody>
              {recentPosts.map((post, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-2.5 px-3 font-medium text-foreground">{post.platform}</td>
                  <td className="py-2.5 px-3 text-muted-foreground max-w-xs truncate">{post.content}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                      post.status === "Published" ? "bg-primary/10 text-primary" :
                      post.status === "Scheduled" ? "bg-accent/10 text-accent" :
                      "bg-muted text-muted-foreground"
                    }`}>{post.status}</span>
                  </td>
                  <td className="py-2.5 px-3 text-foreground">{post.engagement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
