import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FeaturedCard } from "@/components/FeaturedCard";
import { GenreChip } from "@/components/GenreChip";
import { MovieCard } from "@/components/MovieCard";
import { SectionHeader } from "@/components/SectionHeader";
import {
  GENRES,
  getFeaturedMovies,
  getMoviesByGenre,
  getTrendingMovies,
} from "@/data/movies";
import { useColors } from "@/hooks/useColors";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const FEATURED_CARD_WIDTH = SCREEN_WIDTH - 48;

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const featured = getFeaturedMovies();
  const trending = getTrendingMovies();
  const byGenre = selectedGenre ? getMoviesByGenre(selectedGenre) : [];

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 + bottomPad }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: topPad + 16 }]}>
          <View>
            <Text style={[styles.greeting, { color: colors.mutedForeground }]}>
              Good evening
            </Text>
            <Text style={[styles.appName, { color: colors.primary }]}>CineMatch</Text>
          </View>
          <Pressable
            style={[styles.searchBtn, { backgroundColor: colors.secondary, borderColor: colors.border }]}
            onPress={() => router.push("/(tabs)/search")}
          >
            <Text style={[styles.searchText, { color: colors.mutedForeground }]}>
              Search movies...
            </Text>
          </Pressable>
        </View>

        {/* Featured */}
        <SectionHeader
          title="Critically Acclaimed"
          subtitle="Highest rated films"
        />
        <FlatList
          data={featured}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 20 }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <FeaturedCard movie={item} width={FEATURED_CARD_WIDTH} />
          )}
          snapToInterval={FEATURED_CARD_WIDTH + 16}
          decelerationRate="fast"
        />

        {/* Trending */}
        <SectionHeader
          title="Trending Now"
          subtitle="Latest releases"
        />
        <FlatList
          data={trending}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 20, gap: 12 }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MovieCard movie={item} />}
        />

        {/* Browse by genre */}
        <SectionHeader title="Browse by Genre" />
        <FlatList
          data={GENRES}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 20 }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <GenreChip
              genre={item}
              selected={selectedGenre === item.id}
              onPress={() =>
                setSelectedGenre(selectedGenre === item.id ? null : item.id)
              }
            />
          )}
        />

        {selectedGenre && byGenre.length > 0 && (
          <>
            <View style={{ height: 16 }} />
            <FlatList
              data={byGenre}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingLeft: 20, gap: 12 }}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <MovieCard movie={item} />}
            />
          </>
        )}

        {/* Recommended */}
        <SectionHeader
          title="You Might Like"
          subtitle="Based on top ratings"
        />
        <FlatList
          data={[...featured].reverse()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 20, gap: 12 }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MovieCard movie={item} />}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 4,
  },
  greeting: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginBottom: 2,
  },
  appName: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  searchBtn: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 0.5,
  },
  searchText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
});
