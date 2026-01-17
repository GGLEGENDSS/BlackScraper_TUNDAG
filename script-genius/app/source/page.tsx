'use client';

import { useScriptWizard } from "@/lib/store/script-wizard";
import { Button, Card, CardContent } from "@/components/ui/core";
import { useRouter } from "next/navigation";
import { Copy, FileUp, ShieldCheck, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";

export default function SourcePage() {
    const router = useRouter();
    const {
        internalSourceType, internalSourceText, setInternalSource, mode, reset
    } = useScriptWizard();

    const [activeTab, setActiveTab] = useState<'paste' | 'file'>('paste');
    const [localText, setLocalText] = useState(internalSourceText);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: { 'text/plain': ['.txt', '.md'] },
        onDrop: (acceptedFiles) => {
            // Basic file reading for MVP
            const file = acceptedFiles[0];
            const reader = new FileReader();
            reader.onload = () => {
                const text = reader.result as string;
                setLocalText(text); // For preview
                setInternalSource('file', text);
            };
            reader.readAsText(file);
        },
    });

    const handlePasteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setLocalText(e.target.value);
        setInternalSource('paste', e.target.value);
    };

    const handleGenerate = () => {
        // Verified Recap Check
        if (mode === 'recap' && !localText.trim()) {
            alert("Recap Verified Required: Please provide source text to avoid hallucinations.");
            return;
        }

        // Proceed to generation
        router.push('/result');
    };

    return (
        <div className="container mx-auto max-w-5xl p-8 min-h-screen">
            <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" onClick={() => router.back()}>← Back</Button>
                <h1 className="text-3xl font-bold flex-1 text-center">Reference Material</h1>
                <div className="w-20" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Info Side */}
                <div className="space-y-6">
                    <Card className="border-primary/20 bg-primary/5">
                        <CardContent className="p-6 space-y-4">
                            <h3 className="font-bold flex items-center gap-2 text-xl">
                                <ShieldCheck className="text-primary" /> Verified Mode
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                You selected <strong>{mode}</strong>. To ensure professional accuracy and avoid "AI hallucinations",
                                {mode === 'recap' ? " source material is REQUIRED." : " source material is recommended."}
                            </p>

                            <div className="bg-background/50 p-3 rounded text-xs space-y-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                    <span>Anylises Context & Facts</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                    <span>Checks Constraints</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                    <span>Links Citations</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {mode === 'recap' && !localText.trim() && (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 text-yellow-500 bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/20"
                        >
                            <AlertTriangle />
                            <p className="text-sm font-medium">Please add content to proceed.</p>
                        </motion.div>
                    )}
                </div>

                {/* Input Area */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Tabs */}
                    <div className="flex gap-2 border-b border-white/10 pb-1">
                        <button
                            onClick={() => setActiveTab('paste')}
                            className={cn("px-4 py-2 text-sm font-medium transition-colors border-b-2",
                                activeTab === 'paste' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-white"
                            )}
                        >
                            <Copy className="w-4 h-4 inline mr-2" /> Paste Text
                        </button>
                        <button
                            onClick={() => setActiveTab('file')}
                            className={cn("px-4 py-2 text-sm font-medium transition-colors border-b-2",
                                activeTab === 'file' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-white"
                            )}
                        >
                            <FileUp className="w-4 h-4 inline mr-2" /> Upload File
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === 'paste' ? (
                            <motion.div
                                key="paste"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                            >
                                <textarea
                                    className="w-full h-[400px] bg-background/50 border border-input rounded-lg p-4 text-sm resize-none focus:ring-2 ring-primary outline-none transition-all"
                                    placeholder="Paste your script notes, summary, or raw text here..."
                                    value={localText}
                                    onChange={handlePasteChange}
                                />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="file"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                            >
                                <div
                                    {...getRootProps()}
                                    className={cn(
                                        "border-2 border-dashed border-input rounded-lg h-[400px] flex flex-col items-center justify-center cursor-pointer transition-colors bg-background/20 hover:bg-background/40",
                                        isDragActive ? "border-primary bg-primary/10" : ""
                                    )}
                                >
                                    <input {...getInputProps()} />
                                    <FileUp className="w-12 h-12 text-muted-foreground mb-4" />
                                    <p className="font-medium">Drag & drop a file here</p>
                                    <p className="text-xs text-muted-foreground mt-2">.txt, .md supported</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex justify-end pt-4">
                        <Button
                            size="lg"
                            className="px-8 h-12 text-lg shadow-primary/20"
                            onClick={handleGenerate}
                            disabled={mode === 'recap' && !localText.trim()}
                        >
                            Generate Script <ArrowRight className="ml-2" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
