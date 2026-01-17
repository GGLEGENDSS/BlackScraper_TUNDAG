'use client';

import { useEffect, useState } from "react";
import { useScriptWizard } from "@/lib/store/script-wizard";
import { generateMockScript, ScriptBlock, formatDuration } from "@/lib/generators/script-engine";
import { Button, Card, CardContent } from "@/components/ui/core";
import { useRouter } from "next/navigation";
import { Download, Copy, RefreshCw, Check, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function ResultPage() {
    const router = useRouter();
    const { mode, selectedEntity, internalSourceText, durationTarget } = useScriptWizard();
    const [scriptData, setScriptData] = useState<ScriptBlock | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        // Simulate API/Generation Delay
        const timer = setTimeout(() => {
            const result = generateMockScript(
                mode,
                selectedEntity?.title || "Unknown Title",
                internalSourceText,
                durationTarget
            );
            setScriptData(result);
        }, 1500);
        return () => clearTimeout(timer);
    }, [mode, selectedEntity, internalSourceText, durationTarget]);

    if (!scriptData) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <RefreshCw className="w-12 h-12 text-primary animate-spin" />
                <p className="text-xl font-medium animate-pulse">Generating Professional Script...</p>
                <p className="text-sm text-muted-foreground">Analyzing sources • formatting structure • estimating timing</p>
            </div>
        );
    }

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const element = document.createElement("a");
        const file = new Blob([scriptData.parts.map(p => `--- ${p.title} ---\n${p.content}`).join("\n\n")], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `${selectedEntity?.title || 'script'}_${mode}.txt`;
        document.body.appendChild(element);
        element.click();
    };

    return (
        <div className="container mx-auto max-w-5xl p-8 min-h-screen">
            <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" onClick={() => router.back()}>← Edit Config</Button>
                <h1 className="text-3xl font-bold flex-1 text-center">Generated Script</h1>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleDownload}>
                        <Download className="w-4 h-4 mr-2" /> .txt
                    </Button>
                </div>
            </div>

            <div className="space-y-8">
                {scriptData.parts.map((part) => (
                    <motion.div
                        key={part.number}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Card className="glass-card border-primary/20">
                            <div className="bg-primary/10 p-4 border-b border-primary/10 flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-lg">{part.title}</h3>
                                    <span className="text-xs text-primary font-mono bg-primary/20 px-2 py-1 rounded">
                                        Est. Duration: {formatDuration(part.estimatedDuration)}
                                    </span>
                                </div>
                                <Button variant="ghost" size="sm" onClick={() => handleCopy(part.content)}>
                                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                </Button>
                            </div>
                            <CardContent className="p-0">
                                <textarea
                                    className="w-full h-[300px] bg-transparent p-6 resize-none outline-none font-mono text-sm leading-relaxed"
                                    value={part.content}
                                    readOnly
                                />
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}

                <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-bold mb-2 text-sm text-muted-foreground uppercase">Sources Used</h4>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                        <li>• AniList API (Metadata, Genres, Year)</li>
                        {internalSourceText && <li>• Internal Source (User Provided Text/File)</li>}
                    </ul>
                </div>
            </div>
        </div>
    );
}
