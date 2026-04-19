import type { Movie, MovieScores } from "@/types/movie";

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function getScores(movie: Movie): MovieScores {
  const base = Math.min(100, Math.round(movie.rating * 10));
  const seed = hash(movie.id);
  const critOffset = (seed % 13) - 6;
  const audOffset = ((seed >> 4) % 11) - 4;
  const tomatometer = Math.max(5, Math.min(99, base + critOffset));
  const audience = Math.max(20, Math.min(99, base + audOffset + 3));
  return {
    tomatometer,
    audience,
    isFresh: tomatometer >= 60,
  };
}
