import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface Props {
  title: string;
  subtitle?: string;
  linkTo?: string;
}

export function SectionHeader({ title, subtitle, linkTo }: Props) {
  const colors = useColors();
  const router = useRouter();

  return (
    <View style={[styles.row, { borderTopColor: colors.border }]}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>{subtitle}</Text>
        )}
      </View>
      {linkTo && (
        <Pressable onPress={() => router.push(linkTo as any)}>
          <Text style={[styles.link, { color: colors.foreground }]}>See all →</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 24,
    marginBottom: 14,
    marginTop: 36,
    paddingTop: 16,
    borderTopWidth: 1,
  },
  title: {
    fontSize: 30,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -1,
    lineHeight: 34,
  },
  sub: {
    fontSize: 12,
    fontFamily: "Fraunces_400Regular",
    fontStyle: "italic",
    marginTop: 4,
  },
  link: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
});
