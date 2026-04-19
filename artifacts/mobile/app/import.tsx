import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScoreBadge } from "@/components/ScoreBadge";
import { useFavorites } from "@/context/FavoritesContext";
import { useWatchlist } from "@/context/WatchlistContext";
import { useColors } from "@/hooks/useColors";
import type { Movie } from "@/types/movie";
import { decodePayload, type ListKind } from "@/utils/share";

export default function ImportScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { d } = useLocalSearchParams<{ d?: string }>();
  const { favorites, toggleFavorite } = useFavorites();
  const { watchlist, toggleWatchlist } = useWatchlist();
  const [done, setDone] = useState<ListKind | null>(null);

  const payload = useMemo(() => (d ? decodePayload(d) : null), [d]);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleClose = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  const mergeInto = (kind: ListKind) => {
    if (!payload) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const existing = kind === "Watchlist" ? watchlist : favorites;
    const toggle = kind === "Watchlist" ? toggleWatchlist : toggleFavorite;
    const existingIds = new Set(existing.map((m) => m.id));
    payload.m.forEach((movie: Movie) => {
      if (!existingIds.has(movie.id)) toggle(movie);
    });
    setDone(kind);
  };

  if (!payload) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, paddingTop: topPad + 20 },
        ]}
      >
        <View style={styles.headerRow}>
          <Pressable onPress={handleClose} hitSlop={10}>
            <Ionicons name="close" size={24} color={colors.foreground} />
          </Pressable>
        </View>
        <View style={styles.empty}>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
            Invalid link.
          </Text>
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
            This shared list can&apos;t be opened. Ask the sender for a fresh link.
          </Text>
        </View>
      </View>
    );
  }

  const newCount = (kind: ListKind) => {
    const existing = kind === "Watchlist" ? watchlist : favorites;
    const ids = new Set(existing.map((m) => m.id));
    return payload.m.filter((m) => !ids.has(m.id)).length;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 16 }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.kicker, { color: colors.foreground }]}>
            SHARED · {payload.k.toUpperCase()}
          </Text>
          <Pressable onPress={handleClose} hitSlop={10}>
            <Ionicons name="close" size={24} color={colors.foreground} />
          </Pressable>
        </View>
        <Text style={[styles.title, { color: colors.foreground }]}>
          {payload.n}
        </Text>
        <Text style={[styles.count, { color: colors.mutedForeground }]}>
          {payload.m.length} {payload.m.length === 1 ? "title" : "titles"}
        </Text>
      </View>

      <FlatList
        data={payload.m}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: 200 + bottomPad },
        ]}
        ItemSeparatorComponent={() => (
          <View style={[styles.sep, { backgroundColor: colors.border }]} />
        )}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View
              style={[
                styles.swatch,
                { backgroundColor: item.posterColor, borderColor: colors.border },
              ]}
            />
            <View style={styles.rowMain}>
              <Text
                style={[styles.rowTitle, { color: colors.foreground }]}
                numberOfLines={1}
              >
                {item.title}
              </Text>
              <Text
                style={[styles.rowMeta, { color: colors.mutedForeground }]}
                numberOfLines={1}
              >
                {item.year} · {item.director}
              </Text>
              <View style={styles.rowScore}>
                <ScoreBadge movie={item} size="sm" />
              </View>
            </View>
          </View>
        )}
      />

      <View
        style={[
          styles.actions,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: bottomPad + 16,
          },
        ]}
      >
        {done ? (
          <View style={styles.doneRow}>
            <Ionicons name="checkmark-circle" size={20} color={colors.foreground} />
            <Text style={[styles.doneText, { color: colors.foreground }]}>
              Merged into {done}.
            </Text>
            <Pressable
              onPress={handleClose}
              style={[styles.doneBtn, { borderColor: colors.border }]}
            >
              <Text style={[styles.doneBtnText, { color: colors.foreground }]}>
                Done
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.btnRow}>
            <Pressable
              onPress={() => mergeInto("Watchlist")}
              style={[
                styles.btn,
                {
                  borderColor: colors.border,
                  backgroundColor: colors.background,
                },
              ]}
              testID="merge-watchlist"
            >
              <Ionicons name="bookmark-outline" size={16} color={colors.foreground} />
              <Text style={[styles.btnText, { color: colors.foreground }]}>
                Watchlist
              </Text>
              <Text style={[styles.btnSub, { color: colors.mutedForeground }]}>
                +{newCount("Watchlist")}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => mergeInto("Favorites")}
              style={[
                styles.btn,
                {
                  borderColor: colors.border,
                  backgroundColor: colors.foreground,
                },
              ]}
              testID="merge-favorites"
            >
              <Ionicons name="heart-outline" size={16} color={colors.background} />
              <Text style={[styles.btnText, { color: colors.background }]}>
                Favorites
              </Text>
              <Text style={[styles.btnSub, { color: colors.background, opacity: 0.7 }]}>
                +{newCount("Favorites")}
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "transparent",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  kicker: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2.5,
  },
  title: {
    fontSize: 40,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -1.5,
    lineHeight: 44,
    marginTop: 8,
  },
  count: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 6,
  },
  list: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  sep: { height: 1, opacity: 0.15, marginVertical: 14 },
  row: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },
  swatch: {
    width: 44,
    height: 64,
    borderWidth: 1,
  },
  rowMain: { flex: 1, gap: 4 },
  rowTitle: {
    fontSize: 16,
    fontFamily: "Fraunces_700Bold",
    letterSpacing: -0.3,
  },
  rowMeta: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  rowScore: { marginTop: 4 },
  actions: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 24,
    paddingTop: 16,
    borderTopWidth: 1,
  },
  btnRow: {
    flexDirection: "row",
    gap: 12,
  },
  btn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderWidth: 1,
  },
  btnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  btnSub: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  doneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
  },
  doneText: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  doneBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
  },
  doneBtnText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 10,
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
