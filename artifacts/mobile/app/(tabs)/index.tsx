import { Ionicons } from "@expo/vector-icons";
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
const POSTER_CARD_WIDTH = 140;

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
        contentContainerStyle={{ paddingBottom: 110 + bottomPad }}
        showsVerticalScrollIndicator={false}
      >
        {/* Masthead */}
        <View style={[styles.masthead, { paddingTop: topPad + 24, borderBottomColor: colors.border }]}>
          <View style={styles.mastheadTop}>
            <Text style={[styles.kicker, { color: colors.foreground }]}>EST. 2026</Text>
            <Text style={[styles.kicker, { color: colors.foreground }]}>VOL. I</Text>
          </View>
          <Text style={[styles.wordmark, { color: colors.foreground }]}>B24</Text>
          <Text style={[styles.tagline, { color: colors.mutedForeground }]}>
            A curated catalog of essential cinema.
          </Text>
        </View>

        <Pressable
          style={[styles.searchBtn, { borderColor: colors.border }]}
          onPress={() => router.push("/(tabs)/search")}
        >
          <Ionicons name="search" size={16} color={colors.foreground} />
          <Text style={[styles.searchText, { color: colors.foreground }]}>
            Search the catalog
          </Text>
        </Pressable>

        {/* Featured */}
        <SectionHeader
          title="Critically Acclaimed"
          subtitle="The highest rated of the catalog"
        />
        <FlatList
          data={featured}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 24 }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <FeaturedCard movie={item} width={FEATURED_CARD_WIDTH} />
          )}
          snapToInterval={FEATURED_CARD_WIDTH + 16}
          decelerationRate="fast"
        />

        {/* Trending */}
        <SectionHeader
          title="Now Showing"
          subtitle="Latest releases"
        />
        <FlatList
          data={trending}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 24, gap: 16 }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MovieCard movie={item} width={POSTER_CARD_WIDTH} />}
        />

        {/* Browse by genre */}
        <SectionHeader title="By Genre" />
        <FlatList
          data={GENRES}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 24 }}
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
              contentContainerStyle={{ paddingLeft: 24, gap: 16 }}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <MovieCard movie={item} width={POSTER_CARD_WIDTH} />}
            />
          </>
        )}

        {/* Recommended */}
        <SectionHeader
          title="Recommended"
          subtitle="Selected for you"
        />
        <FlatList
          data={[...featured].reverse()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 24, gap: 16 }}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MovieCard movie={item} width={POSTER_CARD_WIDTH} />}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  masthead: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
    marginBottom: 16,
  },
  mastheadTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  kicker: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2.5,
  },
  wordmark: {
    fontSize: 96,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -4,
    lineHeight: 96,
    marginVertical: 4,
  },
  tagline: {
    fontSize: 14,
    fontFamily: "Fraunces_400Regular",
    fontStyle: "italic",
    marginTop: 4,
  },
  searchBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 24,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
  },
  searchText: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
});
