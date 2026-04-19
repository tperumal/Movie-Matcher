import type { Movie } from "@/types/movie";
import { getScores } from "@/utils/scores";

export type ListSortKey =
  | "recent"
  | "critic"
  | "audience"
  | "year"
  | "title";

export const SORT_OPTIONS: { key: ListSortKey; label: string }[] = [
  { key: "recent", label: "Recently added" },
  { key: "critic", label: "Highest critic score" },
  { key: "audience", label: "Highest audience score" },
  { key: "year", label: "Year (newest)" },
  { key: "title", label: "Title (A–Z)" },
];

export function sortMovies(movies: Movie[], key: ListSortKey): Movie[] {
  const arr = [...movies];
  switch (key) {
    case "recent":
      return arr.reverse();
    case "critic":
      return arr.sort((a, b) => getScores(b).tomatometer - getScores(a).tomatometer);
    case "audience":
      return arr.sort((a, b) => getScores(b).audience - getScores(a).audience);
    case "year":
      return arr.sort((a, b) => b.year - a.year);
    case "title":
      return arr.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return arr;
  }
}
