export interface ScriptBlock {
    title: string;
    parts: ScriptPart[];
}

export interface ScriptPart {
    number: number;
    title: string;
    content: string;
    estimatedDuration: number; // seconds
}

export const WORDS_PER_MINUTE = 150;
export const MAX_PART_DURATION_MIN = 20;

export function estimateDuration(text: string): number {
    const words = text.trim().split(/\s+/).length;
    // Standard speaking rate: 150 wpm
    return Math.ceil((words / WORDS_PER_MINUTE) * 60);
}

export function formatDuration(seconds: number): string {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}m ${sec}s`;
}

export function generateMockScript(
    mode: string,
    title: string,
    inputSource: string,
    userTargetDuration: number
): ScriptBlock {
    const fullText = inputSource || "No source provided. Using generic placeholder text for demonstration.\n\n" +
        Array(500).fill("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Anime logic is fascinating.").join(" ");

    const totalDuration = estimateDuration(fullText);
    const maxPartDurationSec = MAX_PART_DURATION_MIN * 60;

    const parts: ScriptPart[] = [];

    if (totalDuration > maxPartDurationSec) {
        // Split into parts
        const numParts = Math.ceil(totalDuration / maxPartDurationSec);
        const charsPerPart = Math.ceil(fullText.length / numParts);

        for (let i = 0; i < numParts; i++) {
            const textSlice = fullText.substr(i * charsPerPart, charsPerPart);
            parts.push({
                number: i + 1,
                title: `Part ${i + 1}: ${mode} Analysis`,
                content: `[HOOK]\nWelcome back to Part ${i + 1} of ${title}!\n\n${textSlice.substring(0, 200)}...\n\n[BODY]\n${textSlice}\n\n[CTA]\nFollow for Part ${i + 2}!`,
                estimatedDuration: estimateDuration(textSlice)
            });
        }
    } else {
        // Single part
        parts.push({
            number: 1,
            title: `Full Script: ${title}`,
            content: `[HOOK]\nHere is the full story of ${title}.\n\n[BODY]\n${fullText}\n\n[CTA]\nLike and Subscribe!`,
            estimatedDuration: totalDuration
        });
    }

    return {
        title: `Script for ${title} (${mode})`,
        parts: parts
    };
}
