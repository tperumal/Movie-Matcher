import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ScoreBadge } from "@/components/ScoreBadge";
import { useFavorites } from "@/context/FavoritesContext";
import { useWatchlist } from "@/context/WatchlistContext";
import { useColors } from "@/hooks/useColors";
import type { Movie } from "@/types/movie";

interface Props {
  movie: Movie;
  width?: number;
  style?: object;
}

export function MovieCard({ movie, width, style }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(0.97, {}, () => {
      scale.value = withSpring(1);
    });
    router.push(`/movie/${movie.id}`);
  };

  const handleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleFavorite(movie);
  };

  const handleWatch = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleWatchlist(movie);
  };

  const favored = isFavorite(movie.id);
  const queued = isInWatchlist(movie.id);

  return (
    <Animated.View style={[width !== undefined && { width }, animatedStyle, style]}>
      <Pressable onPress={handlePress}>
        <View
          style={[
            styles.poster,
            {
              backgroundColor: movie.posterColor,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.posterTop}>
            <Pressable onPress={handleWatch} hitSlop={8} style={styles.iconBtn}>
              <Ionicons
                name={queued ? "bookmark" : "bookmark-outline"}
                size={18}
                color="#F2EDE3"
              />
            </Pressable>
            <Pressable onPress={handleFavorite} hitSlop={8} style={styles.iconBtn}>
              <Ionicons
                name={favored ? "heart" : "heart-outline"}
                size={18}
                color="#F2EDE3"
              />
            </Pressable>
          </View>
        </View>
        <View style={styles.info}>
          <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={2}>
            {movie.title}
          </Text>
          <Text style={[styles.year, { color: colors.mutedForeground }]}>
            {movie.year} · {movie.director}
          </Text>
          <View style={styles.scoreRow}>
            <ScoreBadge movie={movie} size="sm" />
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  poster: {
    width: "100%",
    aspectRatio: 2 / 3,
    borderWidth: 1,
    overflow: "hidden",
  },
  posterTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 8,
  },
  iconBtn: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  info: {
    paddingTop: 10,
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontFamily: "Fraunces_700Bold",
    letterSpacing: -0.3,
    lineHeight: 19,
  },
  year: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.3,
  },
  scoreRow: {
    marginTop: 4,
  },
});
