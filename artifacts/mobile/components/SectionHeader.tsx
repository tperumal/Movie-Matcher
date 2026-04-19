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
    <View style={styles.row}>
      <View>
        <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>{subtitle}</Text>
        )}
      </View>
      {linkTo && (
        <Pressable onPress={() => router.push(linkTo as any)}>
          <Text style={[styles.link, { color: colors.primary }]}>See all</Text>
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
    paddingHorizontal: 20,
    marginBottom: 12,
    marginTop: 24,
  },
  title: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  sub: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 1,
  },
  link: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
});
