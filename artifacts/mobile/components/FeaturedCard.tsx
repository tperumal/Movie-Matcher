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

import { ScoreBadge } from "@/components/ScoreBadge";
import { useFavorites } from "@/context/FavoritesContext";
import { useWatchlist } from "@/context/WatchlistContext";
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
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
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

  const handleWatch = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleWatchlist(movie);
  };

  const favored = isFavorite(movie.id);
  const queued = isInWatchlist(movie.id);

  return (
    <Animated.View style={[animatedStyle, { width, marginRight: 16 }]}>
      <Pressable onPress={handlePress}>
        <View
          style={[
            styles.card,
            { backgroundColor: movie.posterColor, borderColor: colors.border },
          ]}
        >
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.85)"]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0.35 }}
            end={{ x: 0, y: 1 }}
          />
          <View style={styles.topRow}>
            <Text style={styles.featuredTag}>FEATURED</Text>
            <View style={styles.actions}>
              <Pressable onPress={handleWatch} hitSlop={8} style={styles.iconBtn}>
                <Ionicons
                  name={queued ? "bookmark" : "bookmark-outline"}
                  size={18}
                  color="#F2EDE3"
                />
              </Pressable>
              <Pressable onPress={handleFav} hitSlop={8} style={styles.iconBtn}>
                <Ionicons
                  name={favored ? "heart" : "heart-outline"}
                  size={18}
                  color="#F2EDE3"
                />
              </Pressable>
            </View>
          </View>
          <View style={styles.bottom}>
            <Text style={styles.kicker}>
              {movie.genre.slice(0, 2).join(" · ").toUpperCase()}
            </Text>
            <Text style={styles.title} numberOfLines={2}>
              {movie.title}
            </Text>
            <Text style={styles.meta}>
              {movie.year} · DIR. {movie.director.toUpperCase()}
            </Text>
            <View style={styles.scoreWrap}>
              <ScoreBadge movie={movie} size="md" onDark />
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 420,
    overflow: "hidden",
    justifyContent: "space-between",
    padding: 18,
    borderWidth: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  featuredTag: {
    fontSize: 10,
    color: "#F2EDE3",
    fontFamily: "Inter_700Bold",
    letterSpacing: 2.5,
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  bottom: {
    gap: 6,
  },
  kicker: {
    fontSize: 10,
    color: "rgba(242,237,227,0.7)",
    letterSpacing: 2,
    fontFamily: "Inter_600SemiBold",
  },
  title: {
    fontSize: 36,
    color: "#F2EDE3",
    fontFamily: "Fraunces_900Black",
    lineHeight: 40,
    letterSpacing: -1,
  },
  meta: {
    fontSize: 11,
    color: "rgba(242,237,227,0.7)",
    fontFamily: "Inter_500Medium",
    letterSpacing: 1,
    marginTop: 2,
  },
  scoreWrap: {
    marginTop: 10,
  },
});
