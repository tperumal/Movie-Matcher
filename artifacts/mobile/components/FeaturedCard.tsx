import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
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
  width: number;
}

export function FeaturedCard({ movie, width }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(0.98, {}, () => {
      scale.value = withSpring(1);
    });
    router.push(`/movie/${movie.id}`);
  };

  const handleFav = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(movie);
  };

  const favored = isFavorite(movie.id);

  return (
    <Animated.View style={[animatedStyle, { width, marginRight: 16 }]}>
      <Pressable onPress={handlePress}>
        <View
          style={[
            styles.card,
            { backgroundColor: movie.posterColor, borderRadius: colors.radius },
          ]}
        >
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.92)"]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0.3 }}
            end={{ x: 0, y: 1 }}
          />
          <View style={styles.topRow}>
            <View style={styles.badge}>
              <Ionicons name="star" size={10} color="#E8A838" />
              <Text style={styles.badgeText}>{movie.rating.toFixed(1)}</Text>
            </View>
            <Pressable onPress={handleFav} hitSlop={12}>
              <Ionicons
                name={favored ? "heart" : "heart-outline"}
                size={22}
                color={favored ? "#E8A838" : "#fff"}
              />
            </Pressable>
          </View>
          <View style={styles.bottom}>
            <Text style={styles.genre}>
              {movie.genre.slice(0, 2).join(" · ").toUpperCase()}
            </Text>
            <Text style={styles.title} numberOfLines={2}>
              {movie.title}
            </Text>
            <View style={styles.meta}>
              <Text style={styles.metaText}>{movie.year}</Text>
              <View style={styles.dot} />
              <Text style={styles.metaText}>{movie.runtime}m</Text>
              <View style={styles.dot} />
              <Text style={styles.metaText}>{movie.director}</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 280,
    overflow: "hidden",
    justifyContent: "space-between",
    padding: 16,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    color: "#E8A838",
    fontSize: 11,
    fontFamily: "Inter_700Bold",
  },
  bottom: {
    gap: 4,
  },
  genre: {
    fontSize: 9,
    color: "rgba(255,255,255,0.6)",
    letterSpacing: 1.5,
    fontFamily: "Inter_500Medium",
  },
  title: {
    fontSize: 22,
    color: "#fff",
    fontFamily: "Inter_700Bold",
    lineHeight: 28,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  metaText: {
    fontSize: 11,
    color: "rgba(255,255,255,0.55)",
    fontFamily: "Inter_400Regular",
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
});
