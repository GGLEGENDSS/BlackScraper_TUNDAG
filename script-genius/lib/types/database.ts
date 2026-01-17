export type EntityType = 'anime' | 'manga' | 'manhwa';
export type ScriptMode = 'curiosidades' | 'recap' | 'review' | 'top';
export type ScriptDestination = 'youtube' | 'tiktok' | 'ambos';
export type ScriptStyle = 'documentario' | 'narrativa' | 'review_recap' | 'top' | 'curiosidades';
export type SpoilerMode = 'off' | 'until_chapter' | 'full';

export interface Entity {
    id: string; // UUID
    type: EntityType;
    anilist_id?: number;
    mal_id?: number;
    mangadex_id?: string;
    title: string;
    title_romaji?: string;
    year?: number;
    genres: string[];
    cover_image_url?: string;
    created_at: string;
}

export interface Script {
    id: string; // UUID
    entity_id: string;
    mode: ScriptMode;
    destination: ScriptDestination;
    style: ScriptStyle;
    duration_target_sec?: number;
    is_playlist: boolean;
    max_part_minutes: number; // default 20
    spoiler_mode: SpoilerMode;
    spoiler_until_chapter?: number;
    script_text?: string; // The generated script (full or skeletal)
    created_at: string;
}

export interface ScriptPart {
    id: string; // UUID
    script_id: string;
    part_number: number;
    part_title: string;
    part_text: string;
    duration_est_sec: number;
}

export interface InternalSource {
    id: string; // UUID
    script_id: string;
    type: 'paste' | 'file' | 'blocks' | 'notion' | 'dictation';
    content_text: string;
    filename?: string;
}

export interface Source {
    id: string;
    script_id: string;
    source_name: 'AniList' | 'Jikan' | 'MangaDex' | 'Wikipedia' | 'Wikidata';
    url: string;
    used_claim?: string; // What fact was checked against this
    note?: string;
}
