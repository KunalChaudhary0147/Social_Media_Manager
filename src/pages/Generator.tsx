import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Copy, RefreshCw, Send, Twitter, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const platforms = [
  { icon: Twitter, label: "Twitter", maxLen: 280 },
  { icon: Linkedin, label: "LinkedIn", maxLen: 3000 },
  { icon: Instagram, label: "Instagram", maxLen: 2200 },
];

export default function Generator() {
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("Twitter");
  const [generatedContent, setGeneratedContent] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setGeneratedContent("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ prompt, platform }),
        }
      );

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Generation failed");
      }

      // Stream response
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let result = "";

      if (reader) {
        let buffer = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          let newlineIndex: number;
          while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
            let line = buffer.slice(0, newlineIndex);
            buffer = buffer.slice(newlineIndex + 1);
            if (line.endsWith("\r")) line = line.slice(0, -1);
            if (!line.startsWith("data: ")) continue;
            const jsonStr = line.slice(6).trim();
            if (jsonStr === "[DONE]") break;
            try {
              const parsed = JSON.parse(jsonStr);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                result += content;
                setGeneratedContent(result);
              }
            } catch {}
          }
        }
      }
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent);
    toast({ title: "Copied!", description: "Content copied to clipboard" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">AI Content Generator</h1>
        <p className="text-muted-foreground text-sm mt-1">Create engaging social media posts with AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-xl p-5 space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Platform</label>
            <div className="flex gap-2">
              {platforms.map((p) => (
                <button
                  key={p.label}
                  onClick={() => setPlatform(p.label)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    platform === p.label
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  <p.icon className="w-4 h-4" />
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Describe your post</label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., Announce our new product launch with excitement and include a call to action..."
              className="min-h-[120px] bg-muted/50 border-border/50 resize-none"
            />
          </div>

          <Button onClick={generate} disabled={loading || !prompt.trim()} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            {loading ? "Generating..." : "Generate Content"}
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-display font-semibold text-foreground">Generated Content</h2>
            {generatedContent && (
              <div className="flex gap-2">
                <button onClick={copyToClipboard} className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
                  <Copy className="w-4 h-4" />
                </button>
                <button onClick={generate} className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="min-h-[200px] p-4 rounded-lg bg-muted/30 border border-border/30">
            {generatedContent ? (
              <p className="text-sm text-foreground whitespace-pre-wrap">{generatedContent}</p>
            ) : (
              <div className="flex items-center justify-center h-full min-h-[200px] text-muted-foreground">
                <div className="text-center">
                  <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">Your AI-generated content will appear here</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
