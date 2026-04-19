import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScoreBadge } from "@/components/ScoreBadge";
import { useFavorites } from "@/context/FavoritesContext";
import { useWatchlist } from "@/context/WatchlistContext";
import { GENRES, MOVIES } from "@/data/movies";
import { useColors } from "@/hooks/useColors";
import { shareMovie } from "@/utils/share";

export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();

  const movie = MOVIES.find((m) => m.id === id);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  if (!movie) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground }}>Movie not found</Text>
      </View>
    );
  }

  const favored = isFavorite(movie.id);
  const queued = isInWatchlist(movie.id);

  const handleFav = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(movie);
  };

  const handleWatch = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleWatchlist(movie);
  };

  const movieGenres = GENRES.filter((g) => movie.genre.includes(g.id));

  const similar = MOVIES.filter(
    (m) =>
      m.id !== movie.id &&
      m.genre.some((g) => movie.genre.includes(g))
  ).slice(0, 5);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 60 + bottomPad }}
      >
        {/* Hero poster */}
        <View
          style={[
            styles.hero,
            { backgroundColor: movie.posterColor, borderBottomColor: colors.border },
          ]}
        >
          <LinearGradient
            colors={["rgba(0,0,0,0.4)", "transparent", "rgba(0,0,0,0.5)"]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          />
          <View style={[styles.topControls, { paddingTop: topPad + 8 }]}>
            <Pressable
              onPress={() => router.back()}
              style={styles.iconBtn}
              hitSlop={8}
            >
              <Ionicons name="arrow-back" size={20} color="#F2EDE3" />
            </Pressable>
            <Pressable
              onPress={() => shareMovie(movie)}
              style={styles.iconBtn}
              hitSlop={8}
            >
              <Ionicons name="share-outline" size={20} color="#F2EDE3" />
            </Pressable>
          </View>
          <View style={styles.heroBottom}>
            <Text style={styles.heroKicker}>
              {movie.year} · DIR. {movie.director.toUpperCase()}
            </Text>
            <Text style={styles.heroTitle}>{movie.title}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Score row */}
          <View style={[styles.scoreSection, { borderBottomColor: colors.border }]}>
            <ScoreBadge movie={movie} size="lg" />
          </View>

          {/* Genre chips */}
          <View style={styles.genreRow}>
            {movieGenres.map((g) => (
              <View
                key={g.id}
                style={[styles.genreTag, { borderColor: colors.border }]}
              >
                <Text style={[styles.genreTagText, { color: colors.foreground }]}>
                  {g.name}
                </Text>
              </View>
            ))}
            <View style={[styles.genreTag, { borderColor: colors.border }]}>
              <Text style={[styles.genreTagText, { color: colors.foreground }]}>
                {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
              </Text>
            </View>
          </View>

          {/* Action buttons */}
          <View style={styles.actionRow}>
            <Pressable
              onPress={handleWatch}
              style={[
                styles.actionBtn,
                {
                  backgroundColor: queued ? colors.foreground : "transparent",
                  borderColor: colors.border,
                },
              ]}
            >
              <Ionicons
                name={queued ? "bookmark" : "bookmark-outline"}
                size={16}
                color={queued ? colors.background : colors.foreground}
              />
              <Text
                style={[
                  styles.actionText,
                  { color: queued ? colors.background : colors.foreground },
                ]}
              >
                {queued ? "On Watchlist" : "+ Watchlist"}
              </Text>
            </Pressable>
            <Pressable
              onPress={handleFav}
              style={[
                styles.actionBtn,
                {
                  backgroundColor: favored ? colors.accent : "transparent",
                  borderColor: favored ? colors.accent : colors.border,
                },
              ]}
            >
              <Ionicons
                name={favored ? "heart" : "heart-outline"}
                size={16}
                color={favored ? colors.accentForeground : colors.foreground}
              />
              <Text
                style={[
                  styles.actionText,
                  { color: favored ? colors.accentForeground : colors.foreground },
                ]}
              >
                {favored ? "Favorited" : "Favorite"}
              </Text>
            </Pressable>
          </View>

          {/* Overview */}
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
            SYNOPSIS
          </Text>
          <Text style={[styles.overview, { color: colors.foreground }]}>
            {movie.overview}
          </Text>

          {/* Cast */}
          <Text style={[styles.sectionLabel, { color: colors.foreground, marginTop: 28 }]}>
            CAST
          </Text>
          <View style={styles.castList}>
            {movie.cast.map((actor) => (
              <View
                key={actor}
                style={[styles.castChip, { borderColor: colors.border }]}
              >
                <Text style={[styles.castName, { color: colors.foreground }]}>
                  {actor}
                </Text>
              </View>
            ))}
          </View>

          {/* Similar movies */}
          {similar.length > 0 && (
            <>
              <Text style={[styles.sectionLabel, { color: colors.foreground, marginTop: 36 }]}>
                ALSO OF INTEREST
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 14, paddingBottom: 4 }}
              >
                {similar.map((m) => (
                  <Pressable
                    key={m.id}
                    onPress={() => router.push(`/movie/${m.id}`)}
                    style={[
                      styles.similarCard,
                      { backgroundColor: m.posterColor, borderColor: colors.border },
                    ]}
                  >
                    <LinearGradient
                      colors={["transparent", "rgba(0,0,0,0.85)"]}
                      style={StyleSheet.absoluteFill}
                      start={{ x: 0, y: 0.3 }}
                      end={{ x: 0, y: 1 }}
                    />
                    <View style={styles.similarInfo}>
                      <Text style={styles.similarTitle} numberOfLines={2}>
                        {m.title}
                      </Text>
                      <Text style={styles.similarYear}>{m.year}</Text>
                    </View>
                  </Pressable>
                ))}
              </ScrollView>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  hero: {
    height: 480,
    justifyContent: "space-between",
    borderBottomWidth: 1,
  },
  topControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  heroBottom: {
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  heroKicker: {
    fontSize: 11,
    color: "rgba(242,237,227,0.85)",
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2,
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 48,
    color: "#F2EDE3",
    fontFamily: "Fraunces_900Black",
    letterSpacing: -1.5,
    lineHeight: 52,
  },
  content: {
    paddingHorizontal: 24,
  },
  scoreSection: {
    paddingVertical: 24,
    borderBottomWidth: 1,
  },
  genreRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 20,
    marginBottom: 20,
  },
  genreTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
  },
  genreTagText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 14,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2,
    marginBottom: 12,
  },
  overview: {
    fontSize: 17,
    fontFamily: "Fraunces_400Regular",
    lineHeight: 26,
  },
  castList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  castChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
  },
  castName: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  similarCard: {
    width: 140,
    height: 200,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: 10,
    borderWidth: 1,
  },
  similarInfo: {
    gap: 4,
  },
  similarTitle: {
    fontSize: 14,
    fontFamily: "Fraunces_700Bold",
    color: "#F2EDE3",
    lineHeight: 17,
  },
  similarYear: {
    fontSize: 10,
    color: "rgba(242,237,227,0.7)",
    fontFamily: "Inter_500Medium",
    letterSpacing: 1,
  },
});
