'use client';

import { useState } from 'react';
import { useScriptWizard } from "@/lib/store/script-wizard";
import { Button, Card, Input } from "@/components/ui/core";
import { searchAniList, AniListMedia } from "@/lib/api/anilist";
import { useRouter } from "next/navigation";
import { Search, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function SearchPage() {
    const router = useRouter();
    const { setSelectedEntity, mode } = useScriptWizard();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<AniListMedia[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!query.trim()) return;
        setLoading(true);
        // Auto-detect type based on intention? Or just search everything. 
        // AniList search handles mixed results but better to specify.
        // For now, let's search broadly.
        const data = await searchAniList(query);
        setResults(data);
        setLoading(false);
    };

    const handleSelect = (media: AniListMedia) => {
        setSelectedEntity({
            id: media.id.toString(),
            type: media.type.toLowerCase() as any,
            title: media.title.romaji || media.title.english || media.title.native,
            title_romaji: media.title.romaji,
            year: media.startDate.year,
            genres: media.genres,
            cover_image_url: media.coverImage.extraLarge,
            anilist_id: media.id,
            created_at: new Date().toISOString()
        });
        router.push('/config');
    };

    return (
        <div className="container mx-auto max-w-5xl p-8 min-h-screen">
            <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" onClick={() => router.back()}>← Back</Button>
                <h1 className="text-3xl font-bold flex-1 text-center">Select Content</h1>
                <div className="w-20" /> {/* Spacer */}
            </div>

            <div className="flex gap-2 max-w-2xl mx-auto mb-12">
                <Input
                    placeholder="Search Anime, Manga, Manhwa..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    className="h-12 text-lg"
                />
                <Button size="lg" onClick={handleSearch} disabled={loading} className="w-32">
                    {loading ? <Loader2 className="animate-spin" /> : <Search />}
                </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {results.map((media, index) => (
                    <motion.div
                        key={media.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Card
                            className="overflow-hidden group cursor-pointer hover:ring-2 hover:ring-primary transition-all relative h-[380px]" // Fixed height
                            onClick={() => handleSelect(media)}
                        >
                            {/* Image Background */}
                            <div className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105 duration-500"
                                style={{ backgroundImage: `url(${media.coverImage.extraLarge})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            <div className="absolute bottom-0 left-0 right-0 p-4">
                                <h3 className="font-bold text-lg text-white mb-1 line-clamp-2">{media.title.romaji || media.title.english}</h3>
                                <div className="flex justify-between items-center text-xs text-gray-300">
                                    <span>{media.startDate.year || 'N/A'}</span>
                                    <span className="bg-white/20 px-2 py-0.5 rounded uppercase">{media.type}</span>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {results.length === 0 && !loading && (
                <div className="text-center text-muted-foreground mt-20">
                    <p>Search for an anime or manga to begin.</p>
                </div>
            )}
        </div>
    );
}
