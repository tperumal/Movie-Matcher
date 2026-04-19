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

import { useFavorites } from "@/context/FavoritesContext";
import { GENRES, MOVIES } from "@/data/movies";
import { useColors } from "@/hooks/useColors";

export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useFavorites();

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

  const handleFav = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(movie);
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
            { backgroundColor: movie.posterColor },
          ]}
        >
          <LinearGradient
            colors={["transparent", colors.background]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0.4 }}
            end={{ x: 0, y: 1 }}
          />
          {/* Back button */}
          <View style={[styles.topControls, { paddingTop: topPad + 8 }]}>
            <Pressable
              onPress={() => router.back()}
              style={[styles.iconBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]}
              hitSlop={8}
            >
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </Pressable>
            <Pressable
              onPress={handleFav}
              style={[styles.iconBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]}
              hitSlop={8}
            >
              <Ionicons
                name={favored ? "heart" : "heart-outline"}
                size={20}
                color={favored ? "#E8A838" : "#fff"}
              />
            </Pressable>
          </View>

          {/* Rating badge */}
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={16} color="#E8A838" />
            <Text style={styles.ratingScore}>{movie.rating.toFixed(1)}</Text>
            <Text style={styles.ratingMax}>/10</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Genre chips */}
          <View style={styles.genreRow}>
            {movieGenres.map((g) => (
              <View
                key={g.id}
                style={[styles.genreTag, { backgroundColor: g.color + "22", borderColor: g.color + "44" }]}
              >
                <Text style={[styles.genreTagText, { color: g.color }]}>
                  {g.name}
                </Text>
              </View>
            ))}
          </View>

          <Text style={[styles.title, { color: colors.foreground }]}>
            {movie.title}
          </Text>

          {/* Meta row */}
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="calendar-outline" size={14} color={colors.mutedForeground} />
              <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
                {movie.year}
              </Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color={colors.mutedForeground} />
              <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
                {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
              </Text>
            </View>
          </View>

          {/* Director */}
          <View style={[styles.directorRow, { borderColor: colors.border }]}>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>
              DIRECTED BY
            </Text>
            <Text style={[styles.directorName, { color: colors.foreground }]}>
              {movie.director}
            </Text>
          </View>

          {/* Overview */}
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
            OVERVIEW
          </Text>
          <Text style={[styles.overview, { color: colors.foreground }]}>
            {movie.overview}
          </Text>

          {/* Cast */}
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground, marginTop: 20 }]}>
            CAST
          </Text>
          <View style={styles.castList}>
            {movie.cast.map((actor) => (
              <View
                key={actor}
                style={[
                  styles.castChip,
                  { backgroundColor: colors.secondary, borderColor: colors.border },
                ]}
              >
                <Ionicons name="person-outline" size={12} color={colors.mutedForeground} />
                <Text style={[styles.castName, { color: colors.foreground }]}>
                  {actor}
                </Text>
              </View>
            ))}
          </View>

          {/* Save button */}
          <Pressable
            onPress={handleFav}
            style={[
              styles.saveBtn,
              {
                backgroundColor: favored ? colors.secondary : colors.primary,
                borderRadius: colors.radius,
              },
            ]}
          >
            <Ionicons
              name={favored ? "heart" : "heart-outline"}
              size={18}
              color={favored ? colors.primary : colors.primaryForeground}
            />
            <Text
              style={[
                styles.saveBtnText,
                { color: favored ? colors.primary : colors.primaryForeground },
              ]}
            >
              {favored ? "Saved to Favorites" : "Add to Favorites"}
            </Text>
          </Pressable>

          {/* Similar movies */}
          {similar.length > 0 && (
            <>
              <Text style={[styles.sectionLabel, { color: colors.mutedForeground, marginTop: 28 }]}>
                SIMILAR MOVIES
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12, paddingBottom: 4 }}
              >
                {similar.map((m) => {
                  return (
                    <Pressable
                      key={m.id}
                      onPress={() => router.push(`/movie/${m.id}`)}
                      style={[
                        styles.similarCard,
                        { backgroundColor: m.posterColor, borderRadius: colors.radius / 1.5 },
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
                        <View style={styles.similarRating}>
                          <Ionicons name="star" size={9} color="#E8A838" />
                          <Text style={styles.similarRatingText}>{m.rating.toFixed(1)}</Text>
                        </View>
                      </View>
                    </Pressable>
                  );
                })}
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
    height: 320,
    justifyContent: "space-between",
  },
  topControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "baseline",
    alignSelf: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 4,
  },
  ratingScore: {
    fontSize: 42,
    fontFamily: "Inter_700Bold",
    color: "#E8A838",
    lineHeight: 48,
  },
  ratingMax: {
    fontSize: 16,
    color: "rgba(255,255,255,0.5)",
    fontFamily: "Inter_400Regular",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  genreRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 10,
  },
  genreTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 0.5,
  },
  genreTagText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.3,
    lineHeight: 32,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  metaDivider: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "#555",
  },
  directorRow: {
    paddingVertical: 14,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    marginBottom: 20,
  },
  label: {
    fontSize: 9,
    fontFamily: "Inter_500Medium",
    letterSpacing: 1.5,
    marginBottom: 3,
  },
  directorName: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  sectionLabel: {
    fontSize: 9,
    fontFamily: "Inter_500Medium",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  overview: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  castList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  castChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 0.5,
  },
  castName: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    marginTop: 24,
    borderWidth: 0,
  },
  saveBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  similarCard: {
    width: 120,
    height: 170,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: 8,
  },
  similarInfo: {
    gap: 3,
  },
  similarTitle: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
    lineHeight: 15,
  },
  similarRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  similarRatingText: {
    fontSize: 10,
    color: "#E8A838",
    fontFamily: "Inter_600SemiBold",
  },
});
