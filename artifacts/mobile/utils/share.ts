import { Share } from "react-native";

import type { Movie } from "@/types/movie";
import { getScores } from "./scores";

function formatMovieLine(m: Movie): string {
  const s = getScores(m);
  return `• ${m.title} (${m.year}) — ${s.tomatometer}% critics, ${s.audience}% audience`;
}

export async function shareList(listName: string, movies: Movie[]) {
  if (movies.length === 0) return;
  const header = `My B24 ${listName} (${movies.length})`;
  const body = movies.map(formatMovieLine).join("\n");
  const message = `${header}\n\n${body}\n\nShared from B24`;
  try {
    await Share.share({ message, title: `B24 ${listName}` });
  } catch {
    // ignore
  }
}

export async function shareMovie(m: Movie) {
  const s = getScores(m);
  const message = `${m.title} (${m.year})\nDirected by ${m.director}\n${s.tomatometer}% critics · ${s.audience}% audience\n\n${m.overview}\n\nShared from B24`;
  try {
    await Share.share({ message, title: m.title });
  } catch {
    // ignore
  }
}
