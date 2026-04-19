import { Ionicons } from "@expo/vector-icons";
import React, { useMemo } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MovieCard } from "@/components/MovieCard";
import { SortMenu } from "@/components/SortMenu";
import { useWatchlist } from "@/context/WatchlistContext";
import { useColors } from "@/hooks/useColors";
import { useSortPreference } from "@/hooks/useSortPreference";
import { shareList } from "@/utils/share";
import { sortMovies } from "@/utils/sort";

export default function WatchlistScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { watchlist } = useWatchlist();
  const [sortKey, setSortKey] = useSortPreference("@b24_watchlist_sort");
  const sorted = useMemo(() => sortMovies(watchlist, sortKey), [watchlist, sortKey]);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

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
        <Text style={[styles.kicker, { color: colors.foreground }]}>SECTION III</Text>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.foreground }]}>Watchlist.</Text>
          {watchlist.length > 0 && (
            <Pressable
              onPress={() => shareList("Watchlist", sorted)}
              style={[styles.shareBtn, { borderColor: colors.border }]}
              hitSlop={8}
            >
              <Ionicons name="share-outline" size={16} color={colors.foreground} />
              <Text style={[styles.shareText, { color: colors.foreground }]}>Share</Text>
            </Pressable>
          )}
        </View>
        {watchlist.length > 0 && (
          <Text style={[styles.count, { color: colors.mutedForeground }]}>
            {watchlist.length} {watchlist.length === 1 ? "title" : "titles"} to watch
          </Text>
        )}
        {watchlist.length > 1 && (
          <View style={styles.sortRow}>
            <SortMenu value={sortKey} onChange={setSortKey} />
          </View>
        )}
      </View>

      {watchlist.length === 0 ? (
        <View style={styles.empty}>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
            Your watchlist is empty.
          </Text>
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
            Tap the bookmark on any film to queue it for later.
          </Text>
        </View>
      ) : (
        <FlatList
          data={sorted}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={[
            styles.grid,
            { paddingBottom: 110 + bottomPad },
          ]}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <MovieCard movie={item} style={{ flex: 1 }} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
  },
  kicker: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2.5,
    marginBottom: 4,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  title: {
    fontSize: 56,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -2,
    lineHeight: 60,
  },
  shareBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  shareText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  count: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 6,
  },
  sortRow: {
    marginTop: 14,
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
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 10,
    paddingBottom: 80,
  },
  emptyTitle: {
    fontSize: 28,
    fontFamily: "Fraunces_700Bold",
    letterSpacing: -0.5,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
  },
});
