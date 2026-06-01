import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Plus, Twitter, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const scheduledPosts = [
  { id: 1, platform: "Twitter", content: "Exciting news coming your way! Stay tuned 🎉", date: "2026-02-18", time: "10:00 AM", status: "scheduled" },
  { id: 2, platform: "LinkedIn", content: "Our latest article on AI in marketing is now live. Read more →", date: "2026-02-18", time: "2:00 PM", status: "scheduled" },
  { id: 3, platform: "Instagram", content: "New product drop! Check the link in bio 🛍️", date: "2026-02-19", time: "11:30 AM", status: "scheduled" },
  { id: 4, platform: "Twitter", content: "Thread: 5 strategies for better engagement in 2026", date: "2026-02-19", time: "4:00 PM", status: "draft" },
  { id: 5, platform: "LinkedIn", content: "We're hiring! Join our growing team...", date: "2026-02-20", time: "9:00 AM", status: "scheduled" },
];

const platformIcon = { Twitter, LinkedIn: Linkedin, Instagram };

export default function Scheduler() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Post Scheduler</h1>
          <p className="text-muted-foreground text-sm mt-1">Plan and schedule your content calendar</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" /> New Post
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {scheduledPosts.map((post, i) => {
          const Icon = platformIcon[post.platform as keyof typeof platformIcon] || Twitter;
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-xl p-4 hover:border-primary/30 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{post.platform}</span>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  post.status === "scheduled" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                }`}>{post.status}</span>
              </div>
              <p className="text-sm text-foreground mb-3 line-clamp-2">{post.content}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.time}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
