import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Movie } from "@/types/movie";
import { getScores } from "@/utils/scores";

interface Props {
  movie: Movie;
  size?: "sm" | "md" | "lg";
  onDark?: boolean;
}

export function ScoreBadge({ movie, size = "sm", onDark = false }: Props) {
  const colors = useColors();
  const scores = getScores(movie);

  const dim = size === "lg" ? 28 : size === "md" ? 22 : 18;
  const fontSize = size === "lg" ? 16 : size === "md" ? 13 : 11;
  const labelSize = size === "lg" ? 11 : size === "md" ? 9 : 8;
  const textColor = onDark ? "#F2EDE3" : colors.foreground;

  return (
    <View style={[styles.row, { gap: size === "lg" ? 14 : 8 }]}>
      <View style={styles.item}>
        <View
          style={[
            styles.icon,
            {
              width: dim,
              height: dim,
              borderRadius: dim / 2,
              backgroundColor: scores.isFresh ? colors.fresh : "#3a4a2a",
            },
          ]}
        >
          <Text style={[styles.iconChar, { fontSize: dim * 0.55 }]}>
            {scores.isFresh ? "\u{1F345}" : "\u{1F4A5}"}
          </Text>
        </View>
        <View>
          <Text style={[styles.value, { fontSize, color: textColor }]}>
            {scores.tomatometer}%
          </Text>
          {size !== "sm" && (
            <Text
              style={[
                styles.label,
                { fontSize: labelSize, color: onDark ? "rgba(242,237,227,0.6)" : colors.mutedForeground },
              ]}
            >
              CRITICS
            </Text>
          )}
        </View>
      </View>
      <View style={styles.item}>
        <View
          style={[
            styles.icon,
            {
              width: dim,
              height: dim,
              borderRadius: dim / 2,
              backgroundColor: colors.audience,
            },
          ]}
        >
          <Text style={[styles.iconChar, { fontSize: dim * 0.55 }]}>{"\u{1F37F}"}</Text>
        </View>
        <View>
          <Text style={[styles.value, { fontSize, color: textColor }]}>
            {scores.audience}%
          </Text>
          {size !== "sm" && (
            <Text
              style={[
                styles.label,
                { fontSize: labelSize, color: onDark ? "rgba(242,237,227,0.6)" : colors.mutedForeground },
              ]}
            >
              AUDIENCE
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
  iconChar: {
    textAlign: "center",
  },
  value: {
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.2,
  },
  label: {
    fontFamily: "Inter_500Medium",
    letterSpacing: 1,
    marginTop: -1,
  },
});
