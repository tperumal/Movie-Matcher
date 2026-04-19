import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Genre } from "@/types/movie";

interface Props {
  genre: Genre;
  selected: boolean;
  onPress: () => void;
}

export function GenreChip({ genre, selected, onPress }: Props) {
  const colors = useColors();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          borderRadius: colors.radius / 1.5,
          backgroundColor: selected ? genre.color : colors.secondary,
          borderColor: selected ? genre.color : colors.border,
        },
      ]}
    >
      <Ionicons
        name={genre.icon as any}
        size={14}
        color={selected ? "#fff" : colors.mutedForeground}
      />
      <Text
        style={[
          styles.label,
          { color: selected ? "#fff" : colors.mutedForeground },
        ]}
      >
        {genre.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginRight: 8,
    borderWidth: 0.5,
  },
  label: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
});
