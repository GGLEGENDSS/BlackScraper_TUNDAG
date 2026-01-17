'use client';

import { useScriptWizard } from "@/lib/store/script-wizard";
import { Button, Card, CardContent, Input } from "@/components/ui/core";
import { useRouter } from "next/navigation";
import { Clock, Eye, FileText, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function ConfigPage() {
    const router = useRouter();
    const {
        style, setConfig, durationTarget, isPlaylist, spoilerMode, spoilerChapter, mode
    } = useScriptWizard();

    const handleNext = () => {
        // If Recap is selected, we MUST go to "Internal Sources" (Screen 4) for "Verified Recap" check.
        // Otherwise, we might skip to generation (or still go there for optional context).
        // Per spec: "Tela 4 — Material interno (aparece se Recap Completo)"
        if (mode === 'recap') {
            router.push('/source');
        } else {
            // For other modes, maybe optional? Let's send everyone to source for now to add context/notes.
            router.push('/source');
        }
    };

    return (
        <div className="container mx-auto max-w-4xl p-8 min-h-screen">
            <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" onClick={() => router.back()}>← Back</Button>
                <h1 className="text-3xl font-bold flex-1 text-center">Configuration</h1>
                <div className="w-20" />
            </div>

            <div className="grid gap-8">

                {/* Style Selection */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" /> Script Style
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                            { id: 'documentario', label: 'Documentary', desc: 'Informative & Contextual' },
                            { id: 'narrativa', label: 'Narrative', desc: 'Storytelling Focus' },
                            { id: 'review_recap', label: 'Review + Recap', desc: 'Summary & Opinion' },
                            { id: 'top', label: 'Top / List', desc: 'Ranked Items' },
                            { id: 'curiosidades', label: 'Curiosities', desc: 'Quick Facts' },
                        ].map((item) => (
                            <Card
                                key={item.id}
                                onClick={() => setConfig({ style: item.id as any })}
                                className={cn(
                                    "cursor-pointer transition-all border-transparent hover:bg-white/5",
                                    style === item.id ? "ring-2 ring-primary bg-primary/10" : ""
                                )}
                            >
                                <CardContent className="p-4 flex flex-col gap-1">
                                    <span className="font-bold">{item.label}</span>
                                    <span className="text-xs text-muted-foreground">{item.desc}</span>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Duration & Parts */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Clock className="w-5 h-5 text-primary" /> Duration & Structure
                    </h2>

                    <div className="p-6 glass-card rounded-lg space-y-6">
                        <div className="flex justify-between items-center">
                            <span className="font-medium">Target Duration per Part</span>
                            <span className="text-primary font-bold">{Math.floor(durationTarget / 60)} min</span>
                        </div>
                        <input
                            type="range"
                            min="60" max="1200" step="60"
                            value={durationTarget}
                            onChange={(e) => setConfig({ durationTarget: parseInt(e.target.value) })}
                            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>1 min</span>
                            <span>10 min</span>
                            <span>20 min (Max)</span>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                            <span className="font-medium">Playlist Mode (Split if too long)</span>
                            <div
                                className={cn("w-12 h-6 rounded-full p-1 cursor-pointer transition-colors", isPlaylist ? "bg-primary" : "bg-secondary")}
                                onClick={() => setConfig({ isPlaylist: !isPlaylist })}
                            >
                                <div className={cn("w-4 h-4 rounded-full bg-white shadow-sm transition-transform", isPlaylist ? "translate-x-6" : "")} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Spoiler Settings */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Eye className="w-5 h-5 text-primary" /> Spoiler Control
                    </h2>

                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { id: 'off', label: 'No Spoilers', color: 'text-green-400' },
                            { id: 'until_chapter', label: 'Until Chapter X', color: 'text-yellow-400' },
                            { id: 'full', label: 'Full Spoilers', color: 'text-red-400' },
                        ].map((item) => (
                            <Card
                                key={item.id}
                                onClick={() => setConfig({ spoilerMode: item.id as any })}
                                className={cn(
                                    "cursor-pointer transition-all border-transparent hover:bg-white/5",
                                    spoilerMode === item.id ? "ring-2 ring-primary bg-primary/10" : ""
                                )}
                            >
                                <CardContent className="p-4 flex justify-center">
                                    <span className={cn("font-bold", item.color)}>{item.label}</span>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {spoilerMode === 'until_chapter' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                            <Input
                                type="number"
                                placeholder="Enter Chapter Number"
                                value={spoilerChapter || ''}
                                onChange={(e) => setConfig({ spoilerChapter: parseInt(e.target.value) })}
                                className="max-w-xs"
                            />
                        </motion.div>
                    )}
                </section>

                <Button size="lg" className="w-full h-14 text-lg mt-4" onClick={handleNext}>
                    Next Step <ChevronRight className="ml-2" />
                </Button>

            </div>
        </div>
    );
}
