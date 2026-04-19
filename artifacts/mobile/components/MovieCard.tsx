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

import { useFavorites } from "@/context/FavoritesContext";
import { useColors } from "@/hooks/useColors";
import type { Movie } from "@/types/movie";

interface Props {
  movie: Movie;
  style?: object;
}

function StarRating({ rating, color }: { rating: number; color: string }) {
  const full = Math.floor(rating / 2);
  return (
    <View style={styles.stars}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Ionicons
          key={i}
          name={i < full ? "star" : "star-outline"}
          size={10}
          color={i < full ? color : "#555"}
        />
      ))}
      <Text style={[styles.ratingText, { color }]}>{rating.toFixed(1)}</Text>
    </View>
  );
}

export function MovieCard({ movie, style }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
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

  const favored = isFavorite(movie.id);
  const genreLabel = movie.genre.slice(0, 2).join(" · ");

  return (
    <Animated.View style={[animatedStyle, style]}>
      <Pressable onPress={handlePress}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: movie.posterColor,
              borderRadius: colors.radius,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.overlay}>
            <Pressable onPress={handleFavorite} style={styles.favBtn} hitSlop={8}>
              <Ionicons
                name={favored ? "heart" : "heart-outline"}
                size={20}
                color={favored ? "#E8A838" : "#fff"}
              />
            </Pressable>
            <View style={styles.info}>
              <Text style={styles.genre} numberOfLines={1}>
                {genreLabel}
              </Text>
              <Text style={styles.title} numberOfLines={2}>
                {movie.title}
              </Text>
              <StarRating rating={movie.rating} color="#E8A838" />
              <Text style={styles.year}>{movie.year}</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    height: 220,
    overflow: "hidden",
    borderWidth: 0.5,
  },
  overlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  favBtn: {
    alignSelf: "flex-end",
    padding: 4,
  },
  info: {
    gap: 3,
  },
  genre: {
    fontSize: 9,
    color: "rgba(255,255,255,0.7)",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    fontFamily: "Inter_500Medium",
  },
  title: {
    fontSize: 14,
    color: "#fff",
    fontFamily: "Inter_700Bold",
    lineHeight: 18,
  },
  stars: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    marginTop: 2,
  },
  ratingText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    marginLeft: 2,
  },
  year: {
    fontSize: 10,
    color: "rgba(255,255,255,0.5)",
    fontFamily: "Inter_400Regular",
    marginTop: 1,
  },
});
