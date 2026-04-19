import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GenreChip } from "@/components/GenreChip";
import { MovieCard } from "@/components/MovieCard";
import { GENRES, MOVIES, searchMovies } from "@/data/movies";
import { useColors } from "@/hooks/useColors";
import type { Movie } from "@/types/movie";

export default function SearchScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  let results: Movie[] = [];
  if (query.trim().length > 0) {
    results = searchMovies(query);
  } else if (selectedGenre) {
    results = MOVIES.filter((m) => m.genre.includes(selectedGenre));
  } else {
    results = MOVIES;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: topPad + 20,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.kicker, { color: colors.foreground }]}>SECTION II</Text>
        <Text style={[styles.title, { color: colors.foreground }]}>Discover.</Text>
        <View
          style={[
            styles.searchRow,
            { borderColor: colors.border },
          ]}
        >
          <Ionicons name="search" size={18} color={colors.foreground} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Title, director, cast..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.input, { color: colors.foreground }]}
            returnKeyType="search"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery("")} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.foreground} />
            </Pressable>
          )}
        </View>
        <FlatList
          data={GENRES}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 12 }}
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
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={[
          styles.grid,
          { paddingBottom: 110 + bottomPad },
        ]}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Nothing found.
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Try another title.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <MovieCard movie={item} style={{ flex: 1 }} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 4,
    borderBottomWidth: 1,
  },
  kicker: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 56,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -2,
    lineHeight: 60,
    marginBottom: 16,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  grid: {
    paddingHorizontal: 24,
    paddingTop: 20,
    gap: 20,
  },
  row: {
    gap: 16,
    justifyContent: "space-between",
  },
  empty: {
    alignItems: "center",
    paddingTop: 80,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 28,
    fontFamily: "Fraunces_700Bold",
    letterSpacing: -0.5,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
});
