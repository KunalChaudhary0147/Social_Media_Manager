import { useState } from "react";
import { motion } from "framer-motion";
import { Key, Save, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");
  const [saved, setSaved] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    if (!apiKey.trim()) {
      toast({ variant: "destructive", title: "API Key Required", description: "Please enter your API key" });
      return;
    }
    localStorage.setItem("ai_agent_api_key", apiKey);
    setSaved(true);
    toast({ title: "API Key Saved!", description: "Your API key has been saved securely in your browser." });
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Configure your AI agent and preferences</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Key className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-base font-display font-semibold text-foreground">AI Agent API Key</h2>
            <p className="text-sm text-muted-foreground">Enter the API key provided by your programme</p>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground block">API Key</label>
          <Input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Paste your API key here..."
            className="bg-muted/50 border-border/50"
          />
          <p className="text-xs text-muted-foreground">
            This key is stored locally in your browser and used to authenticate AI requests.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">
            {saved ? <CheckCircle className="w-4 h-4 mr-2" /> : <Save className="w-4 h-4 mr-2" />}
            {saved ? "Saved!" : "Save API Key"}
          </Button>
          {localStorage.getItem("ai_agent_api_key") && (
            <div className="flex items-center gap-1.5 text-sm text-primary">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>API key configured</span>
            </div>
          )}
        </div>

        <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-accent mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-foreground">How to get your API key</p>
              <p className="text-muted-foreground mt-1">
                Your API key was provided by the online programme. Check your programme dashboard or email for the key. Paste it in the field above to enable AI-powered content generation.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
