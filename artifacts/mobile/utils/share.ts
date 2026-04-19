import * as Linking from "expo-linking";
import { Share } from "react-native";

import type { Movie } from "@/types/movie";
import { getScores } from "./scores";

export type ListKind = "Watchlist" | "Favorites";

export interface SharedListPayload {
  n: string;
  k: ListKind;
  m: Movie[];
  v: 1;
}

function formatMovieLine(m: Movie): string {
  const s = getScores(m);
  return `• ${m.title} (${m.year}) — ${s.tomatometer}% critics, ${s.audience}% audience`;
}

function encodePayload(payload: SharedListPayload): string {
  return encodeURIComponent(JSON.stringify(payload));
}

function isValidMovie(x: unknown): x is Movie {
  if (!x || typeof x !== "object") return false;
  const m = x as Record<string, unknown>;
  return (
    typeof m.id === "string" &&
    typeof m.title === "string" &&
    typeof m.year === "number" &&
    Array.isArray(m.genre) &&
    m.genre.every((g) => typeof g === "string") &&
    typeof m.rating === "number" &&
    typeof m.runtime === "number" &&
    typeof m.overview === "string" &&
    typeof m.posterColor === "string" &&
    typeof m.director === "string" &&
    Array.isArray(m.cast) &&
    m.cast.every((c) => typeof c === "string")
  );
}

export function decodePayload(encoded: string): SharedListPayload | null {
  try {
    const parsed = JSON.parse(decodeURIComponent(encoded)) as unknown;
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !Array.isArray((parsed as { m?: unknown }).m) ||
      typeof (parsed as { n?: unknown }).n !== "string"
    ) {
      return null;
    }
    const p = parsed as { n: string; k: unknown; m: unknown[] };
    if (p.k !== "Watchlist" && p.k !== "Favorites") return null;
    const seen = new Set<string>();
    const movies: Movie[] = [];
    for (const item of p.m) {
      if (!isValidMovie(item)) continue;
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      movies.push(item);
    }
    if (movies.length === 0) return null;
    return { n: p.n, k: p.k, m: movies, v: 1 };
  } catch {
    return null;
  }
}

export function createListDeepLink(listName: ListKind, movies: Movie[]): string {
  const payload: SharedListPayload = { n: listName, k: listName, m: movies, v: 1 };
  return Linking.createURL("/import", { queryParams: { d: encodePayload(payload) } });
}

export async function shareList(listName: ListKind, movies: Movie[]) {
  if (movies.length === 0) return;
  const header = `My B24 ${listName} (${movies.length})`;
  const body = movies.map(formatMovieLine).join("\n");
  const link = createListDeepLink(listName, movies);
  const message = `${header}\n\n${body}\n\nOpen in B24: ${link}\n\nShared from B24`;
  try {
    await Share.share({ message, title: `B24 ${listName}`, url: link });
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
