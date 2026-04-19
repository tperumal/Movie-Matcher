export interface Movie {
  id: string;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  runtime: number;
  overview: string;
  posterColor: string;
  director: string;
  cast: string[];
}

export interface Genre {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface MovieScores {
  tomatometer: number;
  audience: number;
  isFresh: boolean;
}

export type SortOption = "rating" | "year" | "title";
