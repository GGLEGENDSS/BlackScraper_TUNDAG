'use client';

import { useScriptWizard } from "@/lib/store/script-wizard";
import { Button, Card, CardContent, CardHeader } from "@/components/ui/core";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { MonitorPlay, Youtube, Music2, Layers, BookOpen, Quote, List, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NewScriptPage() {
  const router = useRouter();
  const { destination, mode, language, setDestination, setMode, setLanguage } = useScriptWizard();

  const handleNext = () => {
    router.push('/search'); // Next step
  };

  return (
    <div className="container mx-auto max-w-4xl p-8 min-h-screen flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight mb-2 text-glow">ScriptGenius</h1>
        <p className="text-muted-foreground text-lg">Create professional scripts for Anime, Manga, and Manhwa.</p>
      </motion.div>

      <div className="grid gap-8">
        {/* Destination Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <MonitorPlay className="w-5 h-5 text-primary" /> Destination
          </h2>
          <div className="grid grid-cols-3 gap-4">
            {[
              { id: 'youtube', label: 'YouTube', icon: Youtube },
              { id: 'tiktok', label: 'TikTok / Reels', icon: Music2 },
              { id: 'ambos', label: 'Both', icon: Layers },
            ].map((item) => (
              <Card
                key={item.id}
                onClick={() => setDestination(item.id as any)}
                className={cn(
                  "cursor-pointer transition-all hover:scale-105 border-transparent",
                  destination === item.id ? "ring-2 ring-primary bg-primary/10" : "hover:bg-white/5"
                )}
              >
                <CardContent className="flex flex-col items-center justify-center py-6 gap-3">
                  <item.icon className="w-8 h-8" />
                  <span className="font-medium">{item.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Mode Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" /> Mode
          </h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { id: 'curiosidades', label: 'Curiosities', icon: Quote },
              { id: 'recap', label: 'Recap', icon: Layers }, // Using Layers as placeholder
              { id: 'review', label: 'Review', icon: Star },
              { id: 'top', label: 'Top / Lists', icon: List },
            ].map((item) => (
              <Card
                key={item.id}
                onClick={() => setMode(item.id as any)}
                className={cn(
                  "cursor-pointer transition-all hover:scale-105 border-transparent",
                  mode === item.id ? "ring-2 ring-primary bg-primary/10" : "hover:bg-white/5"
                )}
              >
                <CardContent className="flex flex-col items-center justify-center py-6 gap-3">
                  <item.icon className="w-8 h-8" />
                  <span className="font-medium">{item.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Language Section (Small) */}
        <section className="flex justify-end items-center gap-4">
          <span className="text-sm text-muted-foreground">Language:</span>
          <div className="flex bg-muted rounded-md p-1">
            <button
              onClick={() => setLanguage('PT-BR')}
              className={cn("px-3 py-1 rounded-sm text-sm transition-colors", language === 'PT-BR' ? "bg-background shadow-sm" : "hover:text-white")}
            >
              PT-BR
            </button>
            <button
              onClick={() => setLanguage('EN')}
              className={cn("px-3 py-1 rounded-sm text-sm transition-colors", language === 'EN' ? "bg-background shadow-sm" : "hover:text-white")}
            >
              EN
            </button>
          </div>
        </section>

        <Button size="lg" className="w-full text-lg h-14" onClick={handleNext}>
          Start Project
        </Button>
      </div>
    </div>
  );
}
