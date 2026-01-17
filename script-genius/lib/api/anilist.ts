import axios from 'axios';

const ANILIST_API_URL = 'https://graphql.anilist.co';

export interface AniListMedia {
    id: number;
    title: {
        romaji: string;
        english: string;
        native: string;
    };
    coverImage: {
        extraLarge: string;
        large: string;
    };
    description: string;
    genres: string[];
    averageScore: number;
    startDate: {
        year: number;
    };
    type: 'ANIME' | 'MANGA';
    format: string;
}

const SEARCH_QUERY = `
query ($search: String, $type: MediaType) {
  Page(page: 1, perPage: 10) {
    media(search: $search, type: $type, sort: POPULARITY_DESC) {
      id
      title {
        romaji
        english
        native
      }
      coverImage {
        extraLarge
        large
      }
      description
      genres
      averageScore
      startDate {
        year
      }
      type
      format
    }
  }
}
`;

export const searchAniList = async (query: string, type?: 'ANIME' | 'MANGA') => {
    try {
        const response = await axios.post(ANILIST_API_URL, {
            query: SEARCH_QUERY,
            variables: {
                search: query,
                type: type // Optional: "ANIME" or "MANGA"
            }
        });

        return response.data.data.Page.media as AniListMedia[];
    } catch (error) {
        console.error('Error fetching from AniList:', error);
        return [];
    }
};
